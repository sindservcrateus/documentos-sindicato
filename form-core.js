(function(root){'use strict';
const SECRETARIAS=[
'Secretaria de Governo',
'Secretaria de Administração, Finanças e Orçamento',
'Secretaria de Planejamento e Tecnologia da Informação',
'Secretaria Municipal de Educação',
'Secretaria Municipal de Saúde',
'Secretaria Municipal de Assistência Social',
'Secretaria Municipal de Comunicação Social e Relações Públicas',
'Secretaria Municipal de Segurança Cidadã e Trânsito',
'Secretaria Municipal de Cultura',
'Secretaria Municipal de Proteção à Mulher e à Família',
'Secretaria Municipal de Esporte e Lazer',
'Secretaria Municipal de Desenvolvimento Econômico, Empreendedorismo e Trabalho',
'Secretaria Municipal de Turismo',
'Secretaria Municipal de Desenvolvimento Agrário e Pecuária',
'Secretaria Municipal de Infância, Adolescência e Juventude',
'Secretaria Municipal de Recursos Hídricos e Defesa Civil',
'Secretaria Municipal de Infraestrutura e Serviços Públicos',
'Secretaria Municipal de Meio Ambiente',
'Secretaria Municipal de Desenvolvimento Regional',
'Gabinete da Prefeita',
'Gabinete do Vice-Prefeito',
'Chefia de Gabinete da Prefeita',
'Procuradoria-Geral do Município',
'Controladoria-Geral do Município'
];
const VINCULOS=['ESTATUTÁRIO','CLT','CONTRATO TEMPORÁRIO'];
const ESTADOS=['Solteiro(a)','Casado(a)','União estável','Divorciado(a)','Separado(a)','Viúvo(a)'];
const FIELDS=[['nome','Nome completo'],['identidade','Identidade (RG)'],['emissor','Órgão emissor'],['cpf','CPF'],['titulo','Título de eleitor'],['zona','Zona eleitoral'],['secao','Seção eleitoral'],['nascimento','Data de nascimento'],['funcao','Função / cargo'],['secretaria','Secretaria / órgão de lotação'],['setor','Setor / unidade de lotação'],['vinculo','Vínculo empregatício'],['admissao','Data de admissão'],['estadocivil','Estado civil'],['conjuge','Cônjuge'],['endereco','Endereço'],['numero','Número'],['bairro','Bairro'],['telefone','Telefone / WhatsApp'],['email','E-mail'],['datadoc','Data do documento']];
const MANDATORY=FIELDS.map(x=>x[0]).filter(k=>k!=='email');
function digits(v){return String(v||'').replace(/\D/g,'');}
function cpfValido(v){const s=digits(v);if(s.length!==11||/^(\d)\1{10}$/.test(s))return false;for(let n=9;n<=10;n++){let sum=0;for(let i=0;i<n;i++)sum+=Number(s[i])*(n+1-i);let d=(sum*10)%11;if(d===10)d=0;if(d!==Number(s[n]))return false;}return true;}
function dataValida(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const [y,m,d]=s.split('-').map(Number),dt=new Date(Date.UTC(y,m-1,d));return y>=1900&&dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d;}
function hoje(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Fortaleza',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
function formatDate(v){return v.split('-').reverse().join('/');}
function validar(raw,today=hoje()){
 const d={};for(const [k] of FIELDS)d[k]=String(raw[k]||'').trim().replace(/\s+/g,' ');
 const erros={};for(const [k,label] of FIELDS)if(MANDATORY.includes(k)&&!d[k])erros[k]='Preencha '+label.toLowerCase()+'.';
 if(d.nome&&d.nome.split(' ').length<2)erros.nome='Informe o nome completo.';
 if(d.cpf&&!cpfValido(d.cpf))erros.cpf='CPF inválido. Confira os 11 dígitos.';
 if(d.titulo&&!/^\d{12}$/.test(digits(d.titulo)))erros.titulo='Informe os 12 dígitos do título de eleitor.';
 if(d.zona&&!/^\d{1,3}$/.test(d.zona))erros.zona='Informe uma zona de até 3 dígitos.';
 if(d.secao&&!/^\d{1,4}$/.test(d.secao))erros.secao='Informe uma seção de até 4 dígitos.';
 for(const k of ['nascimento','admissao','datadoc'])if(d[k]&&!dataValida(d[k]))erros[k]='Informe uma data válida.';
 if(dataValida(d.nascimento)&&d.nascimento>today)erros.nascimento='O nascimento não pode ser uma data futura.';
 if(dataValida(d.admissao)&&d.admissao>today)erros.admissao='A admissão não pode ser uma data futura.';
 if(dataValida(d.nascimento)&&dataValida(d.admissao)&&d.admissao<d.nascimento)erros.admissao='A admissão não pode ser anterior ao nascimento.';
 if(d.secretaria&&!SECRETARIAS.includes(d.secretaria))erros.secretaria='Selecione uma secretaria ou órgão da lista.';
 if(d.vinculo&&!VINCULOS.includes(d.vinculo))erros.vinculo='Selecione o vínculo.';
 if(d.estadocivil&&!ESTADOS.includes(d.estadocivil))erros.estadocivil='Selecione o estado civil.';
 if(['Casado(a)','União estável'].includes(d.estadocivil)&&(!d.conjuge||/^não se aplica$/i.test(d.conjuge)))erros.conjuge='Informe o nome completo do cônjuge ou companheiro(a).';
 if(d.telefone&&!/^[1-9]\d9?\d{8}$/.test(digits(d.telefone)))erros.telefone='Informe DDD e telefone com 10 ou 11 dígitos.';
 if(d.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email))erros.email='Informe um e-mail válido.';
 const limits={nome:100,identidade:25,emissor:18,funcao:80,setor:80,conjuge:100,endereco:100,numero:12,bairro:60,email:100};
 for(const [k,max] of Object.entries(limits))if(d[k].length>max)erros[k]='Use no máximo '+max+' caracteres neste campo.';
 return {dados:d,erros,ok:Object.keys(erros).length===0};
}
// Retângulos medidos nas linhas do PDF original; coordenadas a partir do topo.
const SLOTS={
 nome:{x:70,w:480,y:192.6,max:11,min:7},
 identidade:{x:94,w:139,y:221.9,max:10,min:7},emissor:{x:307,w:51,y:221.9,max:9,min:6.5},cpf:{x:386,w:162,y:221.9,max:10,min:7},
 titulo:{x:69,w:187,y:251.2,max:10,min:7},zona:{x:291,w:79,y:251.2,max:10,min:7},secao:{x:406,w:144,y:251.2,max:10,min:7},
 nascimentoD:{x:138,w:27,y:280.5,max:10,min:7},nascimentoM:{x:173,w:26,y:280.5,max:10,min:7},nascimentoA:{x:208,w:43,y:280.5,max:10,min:7},
 funcao:{x:291,w:258,y:280.5,max:10,min:7,lines:2},secretaria:{x:90,w:211,y:309.8,max:9.6,min:6.6,lines:2},setor:{x:332,w:216,y:309.8,max:9.6,min:6.6,lines:2},
 vinculo:{x:145,w:276,y:339,max:10,min:7},admissaoD:{x:472,w:20,y:339,max:9,min:7},admissaoM:{x:501,w:20,y:339,max:9,min:7},admissaoA:{x:529,w:21,y:339,max:9,min:7},
 estadocivil:{x:97,w:121,y:368.3,max:9.5,min:7},conjuge:{x:266,w:282,y:368.3,max:9.5,min:6.6,lines:2},
 endereco:{x:87,w:217,y:397.7,max:9.6,min:6.6,lines:2},numero:{x:324,w:25,y:397.7,max:9,min:6.6},bairro:{x:390,w:156,y:397.7,max:9.6,min:6.6,lines:2},
 telefone:{x:89,w:169,y:427,max:10,min:7},email:{x:298,w:246,y:427,max:9.5,min:6.6},
 documentoD:{x:216,w:42,y:587.3,max:11,min:8},documentoM:{x:278,w:121,y:587.3,max:11,min:8},documentoA:{x:434,w:14,y:587.3,max:10,min:7}
};
function cpfMask(v){const s=digits(v);return s.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/,'$1.$2.$3-$4');}
function phoneMask(v){const s=digits(v);return s.length===11?s.replace(/(\d{2})(\d{5})(\d{4})/,'($1) $2-$3'):s.replace(/(\d{2})(\d{4})(\d{4})/,'($1) $2-$3');}
function pdfValues(d){const r={...d,cpf:cpfMask(d.cpf),telefone:phoneMask(d.telefone)};for(const k of ['nascimento','admissao']){const [y,m,day]=d[k].split('-');r[k+'D']=day;r[k+'M']=m;r[k+'A']=y;}
 const [y,m,day]=d.datadoc.split('-');r.documentoD=day;r.documentoM=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'][Number(m)-1];r.documentoA=y.slice(-2);return r;}
function fitText(text,font,slot){let size=slot.max;while(size>=slot.min){if(font.widthOfTextAtSize(text,size)<=slot.w)return {lines:[text],size};size-=.2;}
 if(slot.lines===2){size=slot.max;while(size>=slot.min){let lines=[''];for(const word of text.split(' ')){const i=lines.length-1,trial=lines[i]?lines[i]+' '+word:word;if(font.widthOfTextAtSize(trial,size)<=slot.w)lines[i]=trial;else lines.push(word);}if(lines.length<=2&&lines.every(l=>font.widthOfTextAtSize(l,size)<=slot.w))return {lines,size};size-=.2;}}
 throw new Error('O conteúdo do campo é muito longo para o espaço do documento. Abrevie sem perder a identificação: '+text);}
async function gerarPdf(d,templateBytes,PDFLib){const pdf=await PDFLib.PDFDocument.load(templateBytes),font=await pdf.embedFont(PDFLib.StandardFonts.Helvetica),page=pdf.getPages()[0],values=pdfValues(d),H=page.getHeight();
 for(const [key,slot] of Object.entries(SLOTS)){const text=String(values[key]||'');let fit;try{fit=fitText(text,font,slot);}catch(e){throw new Error((FIELDS.find(f=>f[0]===key)?.[1]||key)+': '+e.message);}fit.lines.forEach((line,i)=>page.drawText(line,{x:slot.x,y:H-slot.y+(fit.lines.length-1-i)*(fit.size+1.1),size:fit.size,font,color:PDFLib.rgb(0.06,0.06,0.06)}));}
 pdf.setTitle('Cadastro de associados e autorização de desconto em folha');pdf.setAuthor('Sindicato dos Servidores Públicos Municipais de Crateús');pdf.setSubject('Documento preenchido; assinatura e visto devem ser providenciados.');return await pdf.save();}
const api={SECRETARIAS,VINCULOS,ESTADOS,FIELDS,MANDATORY,SLOTS,hoje,validar,cpfValido,dataValida,formatDate,cpfMask,phoneMask,pdfValues,gerarPdf,fitText};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SindicatoDoc=api;
})(typeof window!=='undefined'?window:globalThis);
