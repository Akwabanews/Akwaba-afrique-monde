import json
from generer import ROOT, generate
pairs=json.loads((ROOT/'aliases.json').read_text())
live=set(pairs.values())
block=generate(live,[])
assert block.count('RewriteRule')==10
for src,dst in pairs.items():
    assert f'^article/{src}/?$ /article/{dst} ' in block
assert 'RewriteRule' not in generate({'nouveau'},[])
assert 'RewriteRule' not in generate(live|set(pairs),[])
assert '^article/ancien/?$ /article/actuel ' in generate({'actuel'},[{'42':'ancien'},{'42':'actuel'}])
assert 'RewriteRule' not in generate({'actuel'},[{'42':'ancien'},{'43':'actuel'}])
assert 'RewriteRule' not in generate({'ancien','actuel'},[{'42':'ancien'},{'42':'actuel'}])
try:
    generate({'actuel','autre'},[{'42':'ancien'},{'43':'ancien'},{'42':'actuel','43':'autre'}])
except ValueError: pass
else: raise AssertionError("ambiguïté")
try:
    generate({'../../test'},[])
except ValueError: pass
else: raise AssertionError('traversée')
print('OK')
