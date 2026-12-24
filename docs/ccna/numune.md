# Creating a VLAN

!!! tip "Sample note"
    Replace this with your own note.

```text
conf t
vlan 10
 name USERS
int g0/1
 switchport mode access
 switchport access vlan 10
```
