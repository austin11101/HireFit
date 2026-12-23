import time
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import broker

root = Path(__file__).resolve().parent
for _ in range(120):
    for name, action in [('security', broker.inspect), ('qa', broker.negatives)]:
        request = root / (name + '.request')
        if request.is_file() and not (root / (name + '.result')).exists():
            challenge = request.read_text().strip()
            if challenge.isalnum() and len(challenge) <= 64:
                with (root / (name + '.result')).open('x') as output:
                    json.dump([challenge, action()], output)
    if all((root / (name + '.result')).is_file() for name in ('security','qa')):
        break
    time.sleep(1)
