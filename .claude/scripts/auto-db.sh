#!/bin/bash
# Database management script for /auto commands
# Usage: .claude/scripts/auto-db.sh <command> [args]

DB_PATH="specs/product-state.db"
MIGRATIONS_DIR="specs/migrations"

case "$1" in
  init)
    echo "Initializing database..."
    for f in "$MIGRATIONS_DIR"/*.sql; do
      echo "  Running: $(basename "$f")"
      sqlite3 "$DB_PATH" < "$f"
    done
    echo "Done. Tables:"
    sqlite3 "$DB_PATH" ".tables"
    ;;

  reset)
    echo "Resetting database..."
    rm -f "$DB_PATH"
    for f in "$MIGRATIONS_DIR"/*.sql; do
      sqlite3 "$DB_PATH" < "$f"
    done
    echo "Done."
    ;;

  status)
    echo "=== Features ==="
    sqlite3 -header -column "$DB_PATH" "SELECT id, name, status, branch FROM features ORDER BY priority DESC LIMIT 10"
    echo ""
    echo "=== Active Sessions ==="
    sqlite3 -header -column "$DB_PATH" "SELECT s.id, f.name as feature, s.agent, s.branch FROM sessions s LEFT JOIN features f ON s.feature_id = f.id WHERE s.status = 'active'"
    echo ""
    echo "=== Opportunities ==="
    sqlite3 -header -column "$DB_PATH" "SELECT id, title, status FROM opportunities WHERE status = 'new' LIMIT 5"
    ;;

  add-feature)
    # Usage: auto-db.sh add-feature "name" [priority]
    NAME="$2"
    PRIORITY="${3:-0}"
    ID="feat-$(date +%s)"
    sqlite3 "$DB_PATH" "INSERT INTO features (id, name, priority) VALUES ('$ID', '$NAME', $PRIORITY)"
    echo "Added feature: $ID - $NAME (priority: $PRIORITY)"
    ;;

  claim)
    # Usage: auto-db.sh claim <feature-id> <agent> [branch]
    FEATURE_ID="$2"
    AGENT="$3"
    BRANCH="${4:-feature/$FEATURE_ID}"
    SESSION_ID="sess-$(date +%s)"
    sqlite3 "$DB_PATH" "BEGIN IMMEDIATE; INSERT INTO sessions (id, branch, feature_id, agent, status) VALUES ('$SESSION_ID', '$BRANCH', '$FEATURE_ID', '$AGENT', 'active'); UPDATE features SET status = 'spec', branch = '$BRANCH', assignee = '$AGENT' WHERE id = '$FEATURE_ID'; COMMIT;"
    echo "Claimed: $FEATURE_ID by $AGENT on $BRANCH (session: $SESSION_ID)"
    ;;

  update-status)
    # Usage: auto-db.sh update-status <feature-id> <status>
    FEATURE_ID="$2"
    STATUS="$3"
    sqlite3 "$DB_PATH" "UPDATE features SET status = '$STATUS', updated_at = datetime('now') WHERE id = '$FEATURE_ID'"
    echo "Updated: $FEATURE_ID -> $STATUS"
    ;;

  complete-session)
    # Usage: auto-db.sh complete-session <session-id>
    SESSION_ID="$2"
    sqlite3 "$DB_PATH" "UPDATE sessions SET status = 'completed', updated_at = datetime('now') WHERE id = '$SESSION_ID'"
    echo "Completed session: $SESSION_ID"
    ;;

  add-opportunity)
    # Usage: auto-db.sh add-opportunity "title" "source" "problem"
    TITLE="$2"
    SOURCE="$3"
    PROBLEM="$4"
    ID="opp-$(date +%s)"
    sqlite3 "$DB_PATH" "INSERT INTO opportunities (id, title, source, problem) VALUES ('$ID', '$TITLE', '$SOURCE', '$PROBLEM')"
    echo "Added opportunity: $ID - $TITLE"
    ;;

  cleanup)
    echo "Cleaning up stale state..."
    # Mark old active sessions as failed
    COUNT=$(sqlite3 "$DB_PATH" "UPDATE sessions SET status = 'failed' WHERE status = 'active' AND updated_at < datetime('now', '-24 hours'); SELECT changes();")
    echo "  Marked $COUNT stale sessions as failed"
    # Reset stuck features
    COUNT=$(sqlite3 "$DB_PATH" "UPDATE features SET status = 'backlog', branch = NULL, assignee = NULL WHERE status IN ('spec', 'red') AND updated_at < datetime('now', '-7 days'); SELECT changes();")
    echo "  Reset $COUNT stuck features to backlog"
    ;;

  migrations)
    echo "Applied migrations:"
    sqlite3 -header -column "$DB_PATH" "SELECT * FROM _migrations ORDER BY applied_at"
    ;;

  start-slice)
    # Usage: auto-db.sh start-slice <slice-name> [agent] [phase]
    SLICE="$2"
    AGENT="${3:-supervisor}"
    PHASE="${4:-plan}"
    SESSION_ID="sess-$(date +%s)"
    sqlite3 "$DB_PATH" "INSERT INTO sessions (id, branch, agent, status, context_snapshot) VALUES ('$SESSION_ID', 'main', '$AGENT', 'active', json_object('slice', '$SLICE', 'phase', '$PHASE'))"
    echo "Started session $SESSION_ID for slice: $SLICE (phase: $PHASE)"
    ;;

  get-active-slice)
    sqlite3 -json "$DB_PATH" "SELECT id, json_extract(context_snapshot, '$.slice') as slice, json_extract(context_snapshot, '$.phase') as phase FROM sessions WHERE status = 'active' LIMIT 1"
    ;;

  end-slice)
    # Usage: auto-db.sh end-slice [session-id]
    SESSION_ID="$2"
    if [ -z "$SESSION_ID" ]; then
      sqlite3 "$DB_PATH" "UPDATE sessions SET status = 'completed', updated_at = datetime('now') WHERE status = 'active'"
      echo "Ended all active sessions"
    else
      sqlite3 "$DB_PATH" "UPDATE sessions SET status = 'completed', updated_at = datetime('now') WHERE id = '$SESSION_ID'"
      echo "Ended session: $SESSION_ID"
    fi
    ;;

  update-slice-phase)
    # Usage: auto-db.sh update-slice-phase <phase>
    PHASE="$2"
    sqlite3 "$DB_PATH" "UPDATE sessions SET context_snapshot = json_set(context_snapshot, '$.phase', '$PHASE'), updated_at = datetime('now') WHERE status = 'active'"
    echo "Updated active session phase to: $PHASE"
    ;;

  *)
    echo "Usage: auto-db.sh <command> [args]"
    echo ""
    echo "Commands:"
    echo "  init               - Initialize/migrate database"
    echo "  reset              - Reset database (delete and recreate)"
    echo "  status             - Show features, sessions, opportunities"
    echo "  add-feature        - Add feature to backlog"
    echo "  claim              - Claim feature for implementation"
    echo "  update-status      - Update feature status"
    echo "  complete-session   - Mark session complete"
    echo "  add-opportunity    - Record new opportunity"
    echo "  cleanup            - Clean stale sessions/features"
    echo "  migrations         - Show applied migrations"
    echo "  start-slice        - Start work on a slice"
    echo "  get-active-slice   - Get currently active slice"
    echo "  end-slice          - End active slice session"
    echo "  update-slice-phase - Update phase of active slice"
    ;;

esac
