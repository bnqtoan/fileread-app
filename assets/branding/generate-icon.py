#!/usr/bin/env python3
"""
Fileread App Icon Generator
Design Philosophy: Structured Clarity
"""

from PIL import Image, ImageDraw, ImageFont
import math

# Configuration
SIZE = 1024
PADDING = 80

# Colors - "Structured Clarity" palette
NAVY = "#0A1628"           # Deep midnight navy - trust, professionalism
NAVY_MID = "#162844"       # Mid navy for depth
TEAL = "#00D4AA"           # Luminous teal - AI/digital intelligence
TEAL_DIM = "#00A88A"       # Dimmer teal for depth
WHITE = "#FFFFFF"
WHITE_DIM = "#E8F4F8"

def create_rounded_rect(draw, bbox, radius, fill=None, outline=None, width=1):
    """Draw a rounded rectangle"""
    x1, y1, x2, y2 = bbox

    # Draw rectangles
    draw.rectangle([x1 + radius, y1, x2 - radius, y2], fill=fill)
    draw.rectangle([x1, y1 + radius, x2, y2 - radius], fill=fill)

    # Draw corners
    draw.pieslice([x1, y1, x1 + radius * 2, y1 + radius * 2], 180, 270, fill=fill)
    draw.pieslice([x2 - radius * 2, y1, x2, y1 + radius * 2], 270, 360, fill=fill)
    draw.pieslice([x1, y2 - radius * 2, x1 + radius * 2, y2], 90, 180, fill=fill)
    draw.pieslice([x2 - radius * 2, y2 - radius * 2, x2, y2], 0, 90, fill=fill)

def create_bracket(draw, x, y, width, height, thickness, radius, fill, direction='left'):
    """Draw a code bracket shape - the primary gesture"""
    if direction == 'left':
        # Top horizontal
        create_rounded_rect(draw, [x, y, x + width, y + thickness], radius, fill=fill)
        # Vertical
        create_rounded_rect(draw, [x, y, x + thickness, y + height], radius, fill=fill)
        # Bottom horizontal
        create_rounded_rect(draw, [x, y + height - thickness, x + width, y + height], radius, fill=fill)
    else:
        # Top horizontal
        create_rounded_rect(draw, [x + width - width, y, x + width, y + thickness], radius, fill=fill)
        # Vertical
        create_rounded_rect(draw, [x + width - thickness, y, x + width, y + height], radius, fill=fill)
        # Bottom horizontal
        create_rounded_rect(draw, [x + width - width, y + height - thickness, x + width, y + height], radius, fill=fill)

def main():
    # Create canvas with navy background
    img = Image.new('RGBA', (SIZE, SIZE), NAVY)
    draw = ImageDraw.Draw(img)

    # Outer rounded rectangle background (subtle depth)
    outer_radius = 220
    create_rounded_rect(draw, [0, 0, SIZE, SIZE], outer_radius, fill=NAVY)

    # Center point
    cx, cy = SIZE // 2, SIZE // 2

    # === Document/File Shape (rounded rectangle container) ===
    doc_width = 520
    doc_height = 620
    doc_x = cx - doc_width // 2
    doc_y = cy - doc_height // 2 + 20
    doc_radius = 48

    # Document shadow/depth layer
    create_rounded_rect(draw,
        [doc_x + 8, doc_y + 8, doc_x + doc_width + 8, doc_y + doc_height + 8],
        doc_radius, fill="#050D18")

    # Main document body
    create_rounded_rect(draw,
        [doc_x, doc_y, doc_x + doc_width, doc_y + doc_height],
        doc_radius, fill=NAVY_MID)

    # === Code/Data Lines (representing structured content) ===
    line_x = doc_x + 70
    line_start_y = doc_y + 100
    line_spacing = 52
    line_height = 18
    line_radius = 9

    # Line widths create visual rhythm (like JSON/YAML indentation)
    line_configs = [
        (320, TEAL),           # Full width - key
        (200, WHITE_DIM),      # Indented - value
        (240, WHITE_DIM),      # Indented - value
        (280, TEAL_DIM),       # Key
        (180, WHITE_DIM),      # Indented
        (260, WHITE_DIM),      # Indented
        (220, TEAL),           # Key
        (160, WHITE_DIM),      # Indented
    ]

    for i, (width, color) in enumerate(line_configs):
        y = line_start_y + i * line_spacing
        indent = 40 if i in [1, 2, 4, 5, 7] else 0  # Indentation for "values"
        create_rounded_rect(draw,
            [line_x + indent, y, line_x + indent + width, y + line_height],
            line_radius, fill=color)

    # === Brackets (the primary gesture - code container) ===
    bracket_thickness = 24
    bracket_width = 60
    bracket_height = 180
    bracket_radius = 12
    bracket_y = cy - bracket_height // 2 + 20

    # Left bracket
    bracket_left_x = doc_x - 50
    # Top arm
    create_rounded_rect(draw,
        [bracket_left_x, bracket_y, bracket_left_x + bracket_width, bracket_y + bracket_thickness],
        bracket_radius, fill=TEAL)
    # Vertical
    create_rounded_rect(draw,
        [bracket_left_x, bracket_y, bracket_left_x + bracket_thickness, bracket_y + bracket_height],
        bracket_radius, fill=TEAL)
    # Bottom arm
    create_rounded_rect(draw,
        [bracket_left_x, bracket_y + bracket_height - bracket_thickness, bracket_left_x + bracket_width, bracket_y + bracket_height],
        bracket_radius, fill=TEAL)

    # Right bracket
    bracket_right_x = doc_x + doc_width - 10
    # Top arm
    create_rounded_rect(draw,
        [bracket_right_x, bracket_y, bracket_right_x + bracket_width, bracket_y + bracket_thickness],
        bracket_radius, fill=TEAL)
    # Vertical
    create_rounded_rect(draw,
        [bracket_right_x + bracket_width - bracket_thickness, bracket_y, bracket_right_x + bracket_width, bracket_y + bracket_height],
        bracket_radius, fill=TEAL)
    # Bottom arm
    create_rounded_rect(draw,
        [bracket_right_x, bracket_y + bracket_height - bracket_thickness, bracket_right_x + bracket_width, bracket_y + bracket_height],
        bracket_radius, fill=TEAL)

    # === Corner fold (document metaphor) ===
    fold_size = 80
    fold_x = doc_x + doc_width - fold_size
    fold_y = doc_y

    # Create the folded corner effect
    fold_points = [
        (fold_x, fold_y),
        (doc_x + doc_width, fold_y + fold_size),
        (doc_x + doc_width, fold_y),
    ]
    draw.polygon(fold_points, fill=NAVY)

    # The fold itself (lighter)
    fold_inner_points = [
        (fold_x, fold_y),
        (doc_x + doc_width, fold_y + fold_size),
        (fold_x, fold_y + fold_size),
    ]
    draw.polygon(fold_inner_points, fill="#1E3A5F")

    # Save main icon
    img.save('/Applications/MAMP/htdocs/fileread/assets/branding/icon-1024.png', 'PNG')

    # Generate required sizes
    sizes = [
        (1024, 'icon.png'),
        (512, 'icon-512.png'),
        (192, 'icon-192.png'),
        (180, 'apple-touch-icon.png'),
        (48, 'favicon-48.png'),
    ]

    for size, name in sizes:
        resized = img.resize((size, size), Image.LANCZOS)
        resized.save(f'/Applications/MAMP/htdocs/fileread/assets/branding/{name}', 'PNG')

    # Create adaptive icon foreground (Android)
    # Needs extra padding for safe zone
    adaptive_size = 1024
    adaptive_padding = 200  # ~20% padding for adaptive icon safe zone

    adaptive_fg = Image.new('RGBA', (adaptive_size, adaptive_size), (0, 0, 0, 0))
    # Paste centered with padding
    inner_size = adaptive_size - adaptive_padding * 2
    inner_img = img.resize((inner_size, inner_size), Image.LANCZOS)
    adaptive_fg.paste(inner_img, (adaptive_padding, adaptive_padding))
    adaptive_fg.save('/Applications/MAMP/htdocs/fileread/assets/branding/android-foreground.png', 'PNG')

    # Android background (solid navy)
    adaptive_bg = Image.new('RGBA', (adaptive_size, adaptive_size), NAVY)
    adaptive_bg.save('/Applications/MAMP/htdocs/fileread/assets/branding/android-background.png', 'PNG')

    print("Icons generated successfully!")
    print("Files created:")
    for size, name in sizes:
        print(f"  - {name} ({size}x{size})")
    print("  - android-foreground.png (1024x1024)")
    print("  - android-background.png (1024x1024)")

if __name__ == '__main__':
    main()
