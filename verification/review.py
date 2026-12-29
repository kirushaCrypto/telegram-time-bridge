"""Start in the disposable, patched web-a checkout. Only an isolated browser context can be used."""
import sys
from smoke import openpage, b, p

mode = sys.argv[1] if len(sys.argv) > 1 else 'time'
assert mode in ('time', 'poll', 'film')
page = openpage(mode, 430, 830, '--dark' in sys.argv)
print("Studio Club | offline Web A | synthetic group | Send is intercepted")
print("Press Enter in this terminal to close the browser.")
try:
    input()
finally:
    b.close()
    p.stop()
