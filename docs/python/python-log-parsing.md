# Python Log Parsing

A simple example of a Python note with a short, editable script.

## 1. Read a Log File

This example prints lines from a local text file for further review.

```text
from pathlib import Path

log_file = Path("example.log")
for line in log_file.read_text().splitlines():
    print(line)
```

## 2. Adapt the Script

Replace the sample file name and add filtering as appropriate for your own notes.

- Check the input file path.
- Test with a small sample.
- Document the expected output.
