import glob
parts=[open('00_head.html').read()]
for f in sorted(glob.glob('0*.js')): parts.append(open(f).read())
parts.append("\n})();\n</script>\n</body>\n</html>\n")
open('../index.html','w').write('\n'.join(parts))
