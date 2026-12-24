# Membuat index.html siap deploy dari folder source: python build.py [file_keluaran]
import re,base64,os,sys
R=os.path.dirname(os.path.abspath(__file__))
rd=lambda p:open(os.path.join(R,p),encoding='utf-8').read()
data=lambda m:'data:image/jpeg;base64,'+base64.b64encode(open(os.path.join(R,m.group(0)),'rb').read()).decode()
h=rd('index.html').replace('<link rel="stylesheet" href="src/style.css">','<style>'+rd('src/style.css')+'</style>')
for n in ('game','update','staff','office','lift','dc'):
    h=h.replace(f'<script src="src/{n}.js"></script>','<script>'+re.sub(r'assets/textures/[\w/]+\.jpg',data,rd(f'src/{n}.js'))+'</script>')
open(os.path.join(R,sys.argv[1] if len(sys.argv)>1 else '../index.html'),'w',encoding='utf-8').write(h)
