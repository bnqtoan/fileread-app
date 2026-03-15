#!/usr/bin/env python3
"""
Fileread Splash Screen Generator
Design Philosophy: Structured Clarity
"""

from PIL import Image, ImageDraw, ImageFont
import os

# Configuration
WIDTH = 1284
HEIGHT = 2778

# Colors
NAVY = "#0A1628"
TEAL = "#00D4AA"
WHITE = "#FFFFFF"

def create_rounded_rect(draw, bbox, radius, fill=None):
    """Draw a rounded rectangle"""
    x1, y1, x2, y2 = bbox
    draw.rectangle([x1 + radius, y1, x2 - radius, y2], fill=fill)
    draw.rectangle([x1, y1 + radius, x2, y2 - radius], fill=fill)
    draw.pieslice([x1, y1, x1 + radius * 2, y1 + radius * 2], 180, 270, fill=fill)
    draw.pieslice([x2 - radius * 2, y1, x2, y1 + radius * 2], 270, 360, fill=fill)
    draw.pieslice([x1, y2 - radius * 2, x1 + radius * 2, y2], 90, 180, fill=fill)
    draw.pieslice([x2 - radius * 2, y2 - radius * 2, x2, y2], 0, 90, fill=fill)

def main():
    # Create canvas
    img = Image.new('RGB', (WIDTH, HEIGHT), NAVY)
    draw = ImageDraw.Draw(img)

    cx, cy = WIDTH // 2, HEIGHT // 2 - 100

    # Central icon (simplified version)
    icon_size = 280
    icon_x = cx - icon_size // 2
    icon_y = cy - icon_size // 2

    # Document shape
    doc_radius = 32
    create_rounded_rect(draw,
        [icon_x, icon_y, icon_x + icon_size, icon_y + icon_size * 1.2],
        doc_radius, fill="#162844")

    # Data lines
    line_height = 12
    line_spacing = 32
    line_x = icon_x + 40
    line_start_y = icon_y + 50

    line_widths = [180, 120, 140, 160, 100, 150]
    line_colors = [TEAL, WHITE, WHITE, TEAL, WHITE, WHITE]

    for i, (w, c) in enumerate(zip(line_widths, line_colors)):
        y = line_start_y + i * line_spacing
        indent = 25 if i in [1, 2, 4, 5] else 0
        create_rounded_rect(draw,
            [line_x + indent, y, line_x + indent + w, y + line_height],
            6, fill=c)

    # Brackets
    bracket_t = 14
    bracket_w = 36
    bracket_h = 120
    bracket_y = cy - bracket_h // 2

    # Left bracket
    bx = icon_x - 30
    create_rounded_rect(draw, [bx, bracket_y, bx + bracket_w, bracket_y + bracket_t], 7, fill=TEAL)
    create_rounded_rect(draw, [bx, bracket_y, bx + bracket_t, bracket_y + bracket_h], 7, fill=TEAL)
    create_rounded_rect(draw, [bx, bracket_y + bracket_h - bracket_t, bx + bracket_w, bracket_y + bracket_h], 7, fill=TEAL)

    # Right bracket
    bx = icon_x + icon_size - 6
    create_rounded_rect(draw, [bx, bracket_y, bx + bracket_w, bracket_y + bracket_t], 7, fill=TEAL)
    create_rounded_rect(draw, [bx + bracket_w - bracket_t, bracket_y, bx + bracket_w, bracket_y + bracket_h], 7, fill=TEAL)
    create_rounded_rect(draw, [bx, bracket_y + bracket_h - bracket_t, bx + bracket_w, bracket_y + bracket_h], 7, fill=TEAL)

    # Try to load a font for the wordmark
    font_path = "/Applications/MAMP/htdocs/fileread/.claude/skills/canvas-design/canvas-fonts/GeistMono-Regular.ttf"
    try:
        font = ImageFont.truetype(font_path, 72)
        font_small = ImageFont.truetype(font_path, 28)
    except:
        font = ImageFont.load_default()
        font_small = font

    # Wordmark
    wordmark = "fileread"
    text_y = cy + icon_size // 2 + 140
    bbox = draw.textbbox((0, 0), wordmark, font=font)
    text_width = bbox[2] - bbox[0]
    draw.text((cx - text_width // 2, text_y), wordmark, fill=WHITE, font=font)

    # Tagline
    tagline = "the file viewer for the AI era"
    bbox2 = draw.textbbox((0, 0), tagline, font=font_small)
    tag_width = bbox2[2] - bbox2[0]
    draw.text((cx - tag_width // 2, text_y + 90), tagline, fill=TEAL, font=font_small)

    # Save
    img.save('/Applications/MAMP/htdocs/fileread/assets/branding/splash.png', 'PNG')

    # Also save a square version for Expo splash icon
    square_size = 512
    square_img = Image.new('RGB', (square_size, square_size), NAVY)
    square_draw = ImageDraw.Draw(square_img)

    # Centered mini version
    scx, scy = square_size // 2, square_size // 2 - 20
    s_icon_size = 200

    # Document
    create_rounded_rect(square_draw,
        [scx - s_icon_size // 2, scy - s_icon_size // 2,
         scx + s_icon_size // 2, scy + s_icon_size // 2 + 40],
        24, fill="#162844")

    # Lines
    line_h = 8
    line_sp = 22
    lx = scx - s_icon_size // 2 + 30
    ly = scy - s_icon_size // 2 + 35
    for i, (w, c) in enumerate([(120, TEAL), (80, WHITE), (100, WHITE), (110, TEAL)]):
        y = ly + i * line_sp
        ind = 18 if i in [1, 2] else 0
        create_rounded_rect(square_draw, [lx + ind, y, lx + ind + w, y + line_h], 4, fill=c)

    # Brackets
    bt = 10
    bw = 26
    bh = 80
    by = scy - bh // 2

    # Left
    blx = scx - s_icon_size // 2 - 18
    create_rounded_rect(square_draw, [blx, by, blx + bw, by + bt], 5, fill=TEAL)
    create_rounded_rect(square_draw, [blx, by, blx + bt, by + bh], 5, fill=TEAL)
    create_rounded_rect(square_draw, [blx, by + bh - bt, blx + bw, by + bh], 5, fill=TEAL)

    # Right
    brx = scx + s_icon_size // 2 - 8
    create_rounded_rect(square_draw, [brx, by, brx + bw, by + bt], 5, fill=TEAL)
    create_rounded_rect(square_draw, [brx + bw - bt, by, brx + bw, by + bh], 5, fill=TEAL)
    create_rounded_rect(square_draw, [brx, by + bh - bt, brx + bw, by + bh], 5, fill=TEAL)

    square_img.save('/Applications/MAMP/htdocs/fileread/assets/branding/splash-icon.png', 'PNG')

    print("Splash screens generated!")
    print("  - splash.png (1284x2778)")
    print("  - splash-icon.png (512x512)")

if __name__ == '__main__':
    main()
