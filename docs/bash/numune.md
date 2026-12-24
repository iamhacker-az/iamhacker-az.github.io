# Most frequent IPs

!!! tip "Sample note"
    Replace this with your own note.

```bash
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head
```
