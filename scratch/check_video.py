import json

with open('C:/Users/Muhammad Sufyan/.gemini/antigravity-ide/brain/f21fbd39-b7d9-464f-8989-e8970f6a546e/.system_generated/logs/transcript.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        if 'shipping-map-svg' in line:
            data = json.loads(line)
            content = data.get('content', '')
            start = content.find('<svg class="shipping-map-svg"')
            if start != -1:
                end = content.find('</svg>', start)
                if end != -1:
                    print(content[start:end+6])
                    break
