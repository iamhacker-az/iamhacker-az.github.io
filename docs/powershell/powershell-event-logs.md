# PowerShell Event Logs

A sample note for documenting useful PowerShell commands.

## 1. View Recent Events

Retrieve a small set of recent system events as a starting point.

```text
Get-WinEvent -LogName System -MaxEvents 10 |
  Select-Object TimeCreated, Id, ProviderName, Message
```

## 2. Review the Output

Record the event ID, source and time alongside any relevant context.

- Choose the appropriate log.
- Review event details and timestamps.
- Summarise the result.
