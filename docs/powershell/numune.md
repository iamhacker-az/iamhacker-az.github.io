# Failed logins

!!! tip "Sample note"
    Replace this with your own note.

```powershell
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 20
```
