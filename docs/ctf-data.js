// Yeni CTF: aşağıdakı nümunəni kopyala və siyahıya əlavə et.
// team: "blue" | "red". Öz CTF-ində example sətrini SİL — onda ATT&CK heatmap rənglənəcək.
// step-ə detect: "SPL/KQL/Sigma sorğusu" yazsan, texnika "Can detect" sayılır (yalnız blue).
window.CTFS = [
  {
    "name": "TryHackMe Summit",
    "platform": "TryHackMe",
    "team": "blue",
    "link": "https://medium.com/@zerbaliy3v/tryhackme-summit-50be94eae80d",
    "steps": [
      {
        "time": "Flag 1",
        "name": "Hash values",
        "id": "T1204.002",
        "technique": "Malicious File",
        "color": "#f472b6",
        "log": "sample1.exe\nArtifact: file hash from the analysis report",
        "note": "Analysed the sample and took its hash values.",
        "detect": "Block sample1.exe by hash"
      },
      {
        "time": "Flag 2",
        "name": "IP address",
        "id": "T1071",
        "technique": "Application Layer Protocol",
        "color": "#fbbf24",
        "log": "sample2.exe\nArtifact: outbound connection to an IP address",
        "note": "Moved up the Pyramid of Pain: from the hash to the network destination.",
        "detect": "Firewall rule: deny egress to the destination IP"
      },
      {
        "time": "Flag 3",
        "name": "Domain name",
        "id": "T1071",
        "technique": "Application Layer Protocol",
        "color": "#a78bfa",
        "log": "sample3.exe\nArtifact: DNS requests and domain names",
        "note": "Reviewed the DNS requests made by the sample.",
        "detect": "DNS filter rule: deny the domain"
      },
      {
        "time": "Flag 4",
        "name": "Host artifact",
        "id": "T1112",
        "technique": "Modify Registry",
        "color": "#22d3ee",
        "log": "sample4.exe\nSource: Sysmon event logs",
        "note": "Used Sysmon event logs to find what the sample changed on the host.",
        "detect": "Detection rule on the Sysmon host artifact"
      },
      {
        "time": "Flag 5",
        "name": "Network artifact",
        "id": "T1071",
        "technique": "Application Layer Protocol",
        "color": "#34d399",
        "log": "sample5.exe\n97 bytes per request, every 30 minutes",
        "note": "A steady size and interval point to beaconing.",
        "detect": "Detection rule: 97-byte connections repeating every 30 minutes"
      },
      {
        "time": "Flag 6",
        "name": "Data staging",
        "id": "T1074.001",
        "technique": "Local Data Staging",
        "color": "#fb7185",
        "log": "Sphinx: potential data exfiltration log",
        "note": "Investigated the log of collected data.",
        "detect": "Detection rule on the staged log file"
      }
    ]
  },
  {
    "name": "Phishing to payload",
    "platform": "Example",
    "team": "blue",
    "example": true,
    "link": "",
    "steps": [
      {
        "time": "14:02",
        "name": "Suspicious email",
        "id": "T1566.001",
        "technique": "Spearphishing Attachment",
        "color": "#f472b6",
        "log": "MailGateway  from=billing@invoice-example.com\nsubject=\"Overdue invoice\"\nattachment=invoice.docm  verdict=delivered",
        "note": "External sender with a macro-enabled attachment. I check who else received it and whether it was opened."
      },
      {
        "time": "14:05",
        "name": "Unusual login",
        "id": "T1078",
        "technique": "Valid Accounts",
        "color": "#fbbf24",
        "log": "EventID=4624  LogonType=10\nTargetUserName=j.doe\nIpAddress=203.0.113.45",
        "note": "Remote interactive logon from an address this user has not used before. I confirm it with the user and review failed attempts (4625)."
      },
      {
        "time": "14:15",
        "name": "Suspicious process",
        "id": "T1059.001",
        "technique": "PowerShell",
        "color": "#a78bfa",
        "log": "Sysmon EventID=1\nImage=...\\powershell.exe\nCommandLine=\"powershell -nop -w hidden -enc <base64>\"",
        "note": "Hidden window and encoded command. I decode the command and check the parent process."
      },
      {
        "time": "14:18",
        "name": "Network activity",
        "id": "T1071.001",
        "technique": "Web Protocols",
        "color": "#22d3ee",
        "log": "Sysmon EventID=3\nImage=...\\powershell.exe\nDestinationIp=198.51.100.23  DestinationPort=443",
        "note": "Repeated connections at a steady interval point to beaconing.\nRule: EventID=3 AND Image ends with powershell.exe AND DestinationPort in (443, 8080), more than 10 per IP in 10 minutes."
      },
      {
        "time": "14:25",
        "name": "File detected",
        "id": "T1105",
        "technique": "Ingress Tool Transfer",
        "color": "#34d399",
        "log": "Sysmon EventID=11\nImage=...\\powershell.exe\nTargetFilename=C:\\Users\\Public\\update.exe",
        "note": "A new executable written by PowerShell. I isolate the host, collect the hash and escalate."
      }
    ]
  }
];
