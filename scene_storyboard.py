#!/usr/bin/env python3
"""
Golden Wings Documentary Scene Storyboard Generator

Detects scene changes in a video using ffmpeg and assembles the resulting
frames into a single storyboard image.
"""

import argparse
import math
import os
import shutil
import subprocess
import tempfile
from PIL import Image


def extract_scenes(video_path: str, output_dir: str, threshold: float) -> None:
    """Use ffmpeg to extract frames at scene changes."""
    if not shutil.which("ffmpeg"):
        raise RuntimeError("ffmpeg not found in PATH")

    cmd = [
        "ffmpeg",
        "-i",
        video_path,
        "-vf",
        f"select='gt(scene,{threshold})',scale=320:-1",
        "-vsync",
        "vfr",
        os.path.join(output_dir, "scene_%04d.png"),
    ]
    subprocess.run(cmd, check=True)


def build_storyboard(image_dir: str, output_image: str, cols: int) -> None:
    """Combine extracted frames into a storyboard grid."""
    images = sorted(
        [
            Image.open(os.path.join(image_dir, f))
            for f in os.listdir(image_dir)
            if f.lower().endswith(".png")
        ]
    )

    if not images:
        raise RuntimeError("No scenes were detected; try lowering the threshold")

    width, height = images[0].size
    rows = math.ceil(len(images) / cols)
    board = Image.new("RGB", (cols * width, rows * height))

    for idx, img in enumerate(images):
        r = idx // cols
        c = idx % cols
        board.paste(img, (c * width, r * height))
        img.close()

    board.save(output_image)


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Generate storyboard from video scene changes"
    )
    parser.add_argument("video", help="Path to the video file")
    parser.add_argument(
        "-t",
        "--threshold",
        type=float,
        default=0.4,
        help="Scene change detection threshold (0-1; default 0.4)",
    )
    parser.add_argument(
        "-c", "--cols", type=int, default=5, help="Number of columns in storyboard"
    )
    parser.add_argument(
        "-o",
        "--output",
        default="storyboard.png",
        help="Output storyboard image file",
    )

    args = parser.parse_args()

    with tempfile.TemporaryDirectory() as tmpdir:
        extract_scenes(args.video, tmpdir, args.threshold)
        build_storyboard(tmpdir, args.output, args.cols)
    print(f"Storyboard saved to {args.output}")


if __name__ == "__main__":
    main()
