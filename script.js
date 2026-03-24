function runCode() {
    const code = document.getElementById('codeInput').value.trim();
    const output = document.getElementById('codeOutput');
    
    // Simple simulation of PowerShell commands
    let result = '';
    if (code.toLowerCase().includes('get-process')) {
        result = 'Handles  NPM(K)    PM(K)      WS(K)     CPU(s)     Id  SI ProcessName\n-------  ------    -----      -----     ------     --  -- -----------\n    123      12     4567       8901       1.23   1234   1 chrome\n    456      15     7890      12345       2.34   5678   1 powershell';
    } else if (code.toLowerCase().includes('get-service')) {
        result = 'Status   Name               DisplayName\n------   ----               -----------\nRunning  spooler            Print Spooler\nStopped  wuauserv           Windows Update';
    } else if (code.toLowerCase().includes('write-host')) {
        const match = code.match(/write-host\s+['"](.*)['"]/i);
        result = match ? match[1] : 'Hello, World!';
    } else if (code.toLowerCase().includes('get-childitem')) {
        result = 'Directory: C:\\\n\nMode                LastWriteTime         Length Name\n----                -------------         ------ ----\na----         3/24/2026   2:00 PM            1024 file.txt\nd----         3/24/2026   1:00 PM                folder';
    } else {
        result = 'Command not recognized or simulated. Try: Get-Process, Get-Service, Write-Host "message", Get-ChildItem';
    }
    
    output.textContent = result;
}

function checkQuiz() {
    const answers = {
        q1: 'get-process',
        q2: 'write-host',
        q3: 'invoke-command'
    };
    
    let score = 0;
    for (let q in answers) {
        const selected = document.querySelector(`input[name="${q}"]:checked`);
        if (selected && selected.value === answers[q]) {
            score++;
        }
    }
    
    const result = document.getElementById('quizResult');
    result.textContent = `You got ${score} out of ${Object.keys(answers).length} correct!`;
    result.style.color = score === Object.keys(answers).length ? 'green' : 'orange';
}

function showHint(cmd) {
    const hints = {
        'get-process': 'Use Get-Process to list running processes. Add | Where-Object { $_.CPU -gt 10 } to filter high CPU usage.',
        'write-host': 'Write-Host outputs text to the console. Use -ForegroundColor to change color.',
        'invoke-command': 'Invoke-Command runs scripts on remote computers. Use -ComputerName and -ScriptBlock.',
        'get-service': 'Get-Service lists Windows services. Filter with | Where-Object { $_.Status -eq "Running" }.',
        'rename-item': 'Rename-Item changes file/folder names. Use -Path and -NewName parameters.'
    };
    alert(hints[cmd] || 'No hint available.');
}