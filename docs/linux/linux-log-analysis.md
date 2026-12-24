# Linux Log Analysis

A sample layout for keeping useful Linux commands and log review notes together.

## 1. Review Recent Logs

Inspect recent system messages and narrow the time range when investigating an event.

```text
journalctl -n 50
journalctl --since "1 hour ago"
ls -lh /var/log
```

## 2. Record Observations

Note the service, timestamp and relevant messages so the review can be repeated.

- Identify the affected service.
- Check timestamps and message context.
- Record the relevant findings.
