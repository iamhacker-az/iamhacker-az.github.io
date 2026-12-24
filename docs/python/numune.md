# Extracting IPs from a log

!!! tip "Sample note"
    Replace this with your own note.

```python
import re
log = open("auth.log").read()
print(set(re.findall(r"(?:\d{1,3}\.){3}\d{1,3}", log)))
```
