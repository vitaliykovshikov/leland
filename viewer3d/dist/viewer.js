/*! Three.js and OrbitControls · MIT · see LICENSES.txt */
(()=>{var hg=Object.create;var Id=Object.defineProperty;var ug=Object.getOwnPropertyDescriptor;var dg=Object.getOwnPropertyNames;var fg=Object.getPrototypeOf,pg=Object.prototype.hasOwnProperty;var Ld=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var mg=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of dg(e))!pg.call(i,s)&&s!==t&&Id(i,s,{get:()=>e[s],enumerable:!(n=ug(e,s))||n.enumerable});return i};var fs=(i,e,t)=>(t=i!=null?hg(fg(i)):{},mg(e||!i||!i.__esModule?Id(t,"default",{value:i,enumerable:!0}):t,i));var Br=Ld((VS,Pc)=>{var Cc={currant:{section:"\u041A\u0443\u0449\u0456 \u0442\u0430 \u0433\u043E\u0440\u0456\u0445\u0438",name:"\u0421\u043C\u043E\u0440\u043E\u0434\u0438\u043D\u0430",kind:"shrub",diameter:1.4,color:"#508337"},lavender:{section:"\u0411\u0430\u0433\u0430\u0442\u043E\u0440\u0456\u0447\u043D\u0438\u043A\u0438",name:"\u041B\u0430\u0432\u0430\u043D\u0434\u0430",kind:"shrub",diameter:.8,color:"#8059ba"},juniper:{name:"\u042F\u043B\u0456\u0432\u0435\u0446\u044C \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u0438\u0439",latin:"Juniperus horizontalis",kind:"shrub",diameter:2,height:.3,color:"#518986",light:"\u0421\u043E\u043D\u0446\u0435",soil:"\u0421\u0443\u0445\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",tip:"\u0421\u043B\u0430\u043D\u043A\u0430 \u0445\u0432\u043E\u0439\u043D\u0430 \u0440\u043E\u0441\u043B\u0438\u043D\u0430 \u0434\u043B\u044F \u0441\u0445\u0438\u043B\u0456\u0432 \u0456 \u043F\u0456\u0449\u0430\u043D\u0438\u0445 \u043C\u0456\u0441\u0446\u044C. \u041F\u043E\u0442\u0440\u0456\u0431\u0435\u043D \u0434\u043E\u0431\u0440\u0438\u0439 \u0434\u0440\u0435\u043D\u0430\u0436."},lilac:{name:"\u0411\u0443\u0437\u043E\u043A \u0437\u0432\u0438\u0447\u0430\u0439\u043D\u0438\u0439",latin:"Syringa vulgaris",kind:"shrub",diameter:3,height:4,color:"#ac78cc",light:"\u0421\u043E\u043D\u0446\u0435",soil:"\u0414\u0440\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",tip:"\u041D\u0430\u0439\u0440\u044F\u0441\u043D\u0456\u0448\u0435 \u0446\u0432\u0456\u0442\u0435 \u043D\u0430 \u0441\u043E\u043D\u0446\u0456. \u041D\u0430 \u043A\u0438\u0441\u043B\u043E\u043C\u0443 \u0491\u0440\u0443\u043D\u0442\u0456 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 pH \u043F\u0435\u0440\u0435\u0434 \u043F\u043E\u0441\u0430\u0434\u043A\u043E\u044E."},hydrangea:{name:"\u0413\u043E\u0440\u0442\u0435\u043D\u0437\u0456\u044F \u0432\u043E\u043B\u043E\u0442\u0438\u0441\u0442\u0430 \xAB\u041B\u0430\u0439\u043C\u043B\u0430\u0439\u0442\xBB",latin:"Hydrangea paniculata \u2018Limelight\u2019",kind:"shrub",diameter:2.2,height:2.2,color:"#dce99d",light:"\u0421\u043E\u043D\u0446\u0435 \u0430\u0431\u043E \u043F\u0456\u0432\u0442\u0456\u043D\u044C",soil:"\u0412\u043E\u043B\u043E\u0433\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",tip:"\u041D\u0430 \u043F\u0456\u0449\u0430\u043D\u0438\u0445 \u043C\u0456\u0441\u0446\u044F\u0445 \u0437\u0430\u043C\u0443\u043B\u044C\u0447\u0443\u0439\u0442\u0435 \u0491\u0440\u0443\u043D\u0442 \u0456 \u0440\u0435\u0433\u0443\u043B\u044F\u0440\u043D\u043E \u043F\u043E\u043B\u0438\u0432\u0430\u0439\u0442\u0435. \u0421\u0443\u0446\u0432\u0456\u0442\u0442\u044F \u0437 \u0447\u0430\u0441\u043E\u043C \u0440\u043E\u0436\u0435\u0432\u0456\u044E\u0442\u044C."},cinquefoil:{name:"\u041F\u0435\u0440\u0441\u0442\u0430\u0447 \u043A\u0443\u0449\u043E\u0432\u0438\u0439",latin:"Dasiphora fruticosa",alias:"Potentilla fruticosa",kind:"shrub",diameter:1.2,height:.9,color:"#ffc334",light:"\u0421\u043E\u043D\u0446\u0435 \u0430\u0431\u043E \u043F\u0456\u0432\u0442\u0456\u043D\u044C",soil:"\u0414\u0440\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",tip:"\u041D\u0430 \u0441\u043E\u043D\u0446\u0456 \u0443\u0442\u0432\u043E\u0440\u044E\u0454 \u0431\u0456\u043B\u044C\u0448\u0435 \u0436\u043E\u0432\u0442\u0438\u0445 \u043A\u0432\u0456\u0442\u043E\u043A. \u041F\u0456\u0434\u0445\u043E\u0434\u0438\u0442\u044C \u0434\u043B\u044F \u043D\u0435\u0432\u0438\u0441\u043E\u043A\u043E\u0433\u043E \u0431\u043E\u0440\u0434\u044E\u0440\u0443."},ninebark:{name:"\u041F\u0443\u0445\u0438\u0440\u043E\u043F\u043B\u0456\u0434\u043D\u0438\u043A \u043A\u0430\u043B\u0438\u043D\u043E\u043B\u0438\u0441\u0442\u0438\u0439",latin:"Physocarpus opulifolius",kind:"shrub",diameter:1.8,height:2.1,color:"#89435c",light:"\u0421\u043E\u043D\u0446\u0435 \u0430\u0431\u043E \u043F\u0456\u0432\u0442\u0456\u043D\u044C",soil:"\u0421\u0432\u0456\u0436\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",tip:"\u0414\u043B\u044F \u0436\u0438\u0432\u043E\u043F\u043B\u043E\u0442\u0443 \u0430\u0431\u043E \u043A\u043E\u043B\u044C\u043E\u0440\u043E\u0432\u043E\u0433\u043E \u0430\u043A\u0446\u0435\u043D\u0442\u0443. \u0423 \u043C\u043E\u0434\u0435\u043B\u0456 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u0444\u043E\u0440\u043C\u0443 \u0437 \u0431\u043E\u0440\u0434\u043E\u0432\u0438\u043C \u043B\u0438\u0441\u0442\u044F\u043C, \u0449\u043E \u043A\u0440\u0430\u0449\u0435 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u0454 \u043A\u043E\u043B\u0456\u0440 \u043D\u0430 \u0441\u043E\u043D\u0446\u0456."},dogwood:{name:"\u0414\u0435\u0440\u0435\u043D \u0431\u0456\u043B\u0438\u0439",latin:"Cornus alba",alias:"\u0421\u0432\u0438\u0434\u0438\u043D\u0430 \u0431\u0456\u043B\u0430",kind:"shrub",diameter:2.5,height:2.6,color:"#88ad58",light:"\u0421\u043E\u043D\u0446\u0435 \u0430\u0431\u043E \u043F\u0456\u0432\u0442\u0456\u043D\u044C",soil:"\u0412\u043E\u043B\u043E\u0433\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",tip:"\u041F\u0456\u0434\u0445\u043E\u0434\u0438\u0442\u044C \u0434\u043B\u044F \u0432\u043E\u043B\u043E\u0433\u0456\u0448\u043E\u0457 \u0447\u0430\u0441\u0442\u0438\u043D\u0438 \u0441\u0430\u0434\u0443. \u041C\u043E\u043B\u043E\u0434\u0456 \u043F\u0430\u0433\u043E\u043D\u0438 \u0432\u0437\u0438\u043C\u043A\u0443 \u0432\u0438\u0440\u0456\u0437\u043D\u044F\u044E\u0442\u044C\u0441\u044F \u0447\u0435\u0440\u0432\u043E\u043D\u043E\u044E \u043A\u043E\u0440\u043E\u044E."},hosta:{name:"\u0425\u043E\u0441\u0442\u0430",latin:"Hosta",kind:"shrub",perennial:!0,diameter:1,height:.5,color:"#568f79",light:"\u041F\u0456\u0432\u0442\u0456\u043D\u044C \u0430\u0431\u043E \u0442\u0456\u043D\u044C",soil:"\u0412\u043E\u043B\u043E\u0433\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",tip:"\u0414\u043B\u044F \u043C\u0456\u0441\u0446\u044F \u043F\u0456\u0434 \u043A\u0440\u043E\u043D\u043E\u044E \u0437 \u0433\u0443\u043C\u0443\u0441\u043D\u0438\u043C \u0491\u0440\u0443\u043D\u0442\u043E\u043C. \u0412\u0438\u0431\u0438\u0440\u0430\u0439\u0442\u0435 \u0437\u0438\u043C\u043E\u0441\u0442\u0456\u0439\u043A\u0438\u0439 \u0441\u043E\u0440\u0442 \u0456 \u043D\u0435 \u0434\u043E\u043F\u0443\u0441\u043A\u0430\u0439\u0442\u0435 \u043F\u0435\u0440\u0435\u0441\u0438\u0445\u0430\u043D\u043D\u044F."},peony:{name:"\u041F\u0456\u0432\u043E\u043D\u0456\u044F \u043C\u043E\u043B\u043E\u0447\u043D\u043E\u043A\u0432\u0456\u0442\u043A\u043E\u0432\u0430",latin:"Paeonia lactiflora",kind:"shrub",perennial:!0,diameter:1,height:.9,color:"#e77698",light:"\u0421\u043E\u043D\u0446\u0435",soil:"\u0421\u0432\u0456\u0436\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",tip:"\u041F\u043E\u0442\u0440\u0435\u0431\u0443\u0454 \u0440\u043E\u0434\u044E\u0447\u043E\u0433\u043E \u0491\u0440\u0443\u043D\u0442\u0443 \u0431\u0435\u0437 \u0437\u0430\u0441\u0442\u043E\u044E \u0432\u043E\u0434\u0438. \u0417\u0430\u043B\u0438\u0448\u0442\u0435 \u043C\u0456\u0441\u0446\u0435 \u0434\u043B\u044F \u0440\u043E\u0437\u0440\u043E\u0441\u0442\u0430\u043D\u043D\u044F \u043A\u0443\u0440\u0442\u0438\u043D\u0438."},iris:{name:"\u041F\u0456\u0432\u043D\u0438\u043A\u0438 \u0441\u0438\u0431\u0456\u0440\u0441\u044C\u043A\u0456",latin:"Iris sibirica",alias:"\u0406\u0440\u0438\u0441 \u0441\u0438\u0431\u0456\u0440\u0441\u044C\u043A\u0438\u0439",kind:"shrub",perennial:!0,diameter:.8,height:.9,color:"#7354c4",light:"\u0421\u043E\u043D\u0446\u0435 \u0430\u0431\u043E \u043F\u0456\u0432\u0442\u0456\u043D\u044C",soil:"\u0412\u043E\u043B\u043E\u0433\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",tip:"\u041F\u0456\u0434\u0445\u043E\u0434\u044F\u0442\u044C \u0434\u043B\u044F \u0432\u043E\u043B\u043E\u0433\u043E\u0433\u043E \u043A\u0440\u0430\u044E \u043A\u043E\u043F\u0430\u043D\u043A\u0438. \u0412\u0438\u0441\u0430\u0434\u0436\u0443\u0439\u0442\u0435 \u043D\u0430 \u0431\u0435\u0440\u0435\u0437\u0456 \u0432\u0438\u0449\u0435 \u0440\u0456\u0432\u043D\u044F \u0432\u043E\u0434\u0438."},echinacea:{name:"\u0415\u0445\u0456\u043D\u0430\u0446\u0435\u044F \u043F\u0443\u0440\u043F\u0443\u0440\u043E\u0432\u0430",latin:"Echinacea purpurea",kind:"shrub",perennial:!0,diameter:.6,height:1,color:"#d35b97",light:"\u0421\u043E\u043D\u0446\u0435 \u0430\u0431\u043E \u043F\u0456\u0432\u0442\u0456\u043D\u044C",soil:"\u0414\u0440\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",tip:"\u041A\u0440\u0430\u0449\u0435 \u0446\u0432\u0456\u0442\u0435 \u043D\u0430 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E\u043C\u0443 \u043C\u0456\u0441\u0446\u0456. \u041F\u0456\u0441\u043B\u044F \u0432\u043A\u043E\u0440\u0456\u043D\u0435\u043D\u043D\u044F \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0442\u044C \u043F\u043E\u0441\u0443\u0445\u0443, \u043F\u0440\u0438\u0432\u0430\u0431\u043B\u044E\u0454 \u0437\u0430\u043F\u0438\u043B\u044E\u0432\u0430\u0447\u0456\u0432."}};(()=>{let i="\u0421\u043E\u043D\u0446\u0435",e="\u0421\u043E\u043D\u0446\u0435 \u0430\u0431\u043E \u043F\u0456\u0432\u0442\u0456\u043D\u044C",t="\u0414\u0440\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",n="\u0412\u043E\u043B\u043E\u0433\u0438\u0439 \u0491\u0440\u0443\u043D\u0442",s="\u041F\u043B\u043E\u0434\u043E\u0432\u0456 \u0434\u0435\u0440\u0435\u0432\u0430",r="\u041B\u0438\u0441\u0442\u044F\u043D\u0456 \u0434\u0435\u0440\u0435\u0432\u0430",o="\u0425\u0432\u043E\u0439\u043D\u0456 \u0434\u0435\u0440\u0435\u0432\u0430";function a(f,p,x,m,g,v,M,y,w={}){let{old:S,alias:_,light:b=i,soil:R=t}=w,E={kind:"tree",base:f,section:m,name:p,latin:x,alias:_,color:g,light:b,soil:R,tip:y};for(let[U,H,N]of[["Young","\u041C\u0430\u043B\u0430",M],["","\u0414\u043E\u0440\u043E\u0441\u043B\u0430",v],["Old","\u0421\u0442\u0430\u0440\u0430",S]]){if(!N)continue;let[K,$]=N,ne=f==="peach"?U?"\u041C\u0430\u043B\u0438\u0439":"\u0414\u043E\u0440\u043E\u0441\u043B\u0438\u0439":H;Cc[f+U]={...E,diameter:K,height:$,stage:ne,baseName:p,name:U?p+" ("+ne.toLowerCase()+")":p}}}a("apple","\u042F\u0431\u043B\u0443\u043D\u044F","Malus domestica",s,"#609333",[4,4.22],[1.4,2.1],"\u0414\u043B\u044F \u0441\u0442\u0430\u0440\u043E\u0457 \u044F\u0431\u043B\u0443\u043D\u0456 \u043F\u0435\u0440\u0435\u0434\u0431\u0430\u0447\u0435\u043D\u043E \u0448\u0438\u0440\u043E\u043A\u0443 \u0440\u043E\u0437\u043B\u043E\u0433\u0443 \u043A\u0440\u043E\u043D\u0443.",{old:[6,5.2],alias:"\u042F\u0431\u043B\u043E\u043D\u044F"}),a("cherry","\u0412\u0438\u0448\u043D\u044F","Prunus cerasus",s,"#9eaf53",[3,3.76],[1.2,1.8],"\u0412\u0438\u0448\u043D\u044E \u043D\u0430 \u043F\u043B\u0430\u043D\u0456 \u043F\u043E\u0437\u043D\u0430\u0447\u0435\u043D\u043E \u0441\u0432\u0456\u0442\u043B\u043E-\u0440\u043E\u0436\u0435\u0432\u0438\u043C \u0446\u0432\u0456\u0442\u043E\u043C."),a("sweetCherry","\u0427\u0435\u0440\u0435\u0448\u043D\u044F","Prunus avium",s,"#649646",[5,6],[1.5,2.4],"\u041D\u0430 \u043F\u043B\u0430\u043D\u0456 \u043F\u043E\u0437\u043D\u0430\u0447\u0435\u043D\u0430 \u043F\u0430\u0440\u0430\u043C\u0438 \u0442\u0435\u043C\u043D\u043E-\u0447\u0435\u0440\u0432\u043E\u043D\u0438\u0445 \u043F\u043B\u043E\u0434\u0456\u0432."),a("plum","\u0421\u043B\u0438\u0432\u0430","Prunus domestica",s,"#578442",[3.6,4.4],[1.3,2],"\u0414\u043B\u044F \u0441\u0442\u0430\u0440\u043E\u0457 \u0441\u043B\u0438\u0432\u0438 \u043F\u0435\u0440\u0435\u0434\u0431\u0430\u0447\u0435\u043D\u043E \u0448\u0438\u0440\u043E\u043A\u0443 \u043D\u0435\u0440\u0456\u0432\u043D\u0443 \u043A\u0440\u043E\u043D\u0443.",{old:[5,4.8]}),a("peach","\u041F\u0435\u0440\u0441\u0438\u043A","Prunus persica",s,"#8ca854",[3.4,3.2],[1.4,1.7],"\u041F\u0435\u0440\u0441\u0438\u043A \u043F\u043E\u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439 \u043F\u043E\u043C\u0430\u0440\u0430\u043D\u0447\u0435\u0432\u0438\u043C\u0438 \u043F\u043B\u043E\u0434\u0430\u043C\u0438 \u043D\u0430 \u043D\u0435\u0432\u0438\u0441\u043E\u043A\u0456\u0439 \u043A\u0440\u043E\u043D\u0456."),a("pear","\u0413\u0440\u0443\u0448\u0430","Pyrus communis",s,"#528047",[4,5.5],[1.2,2.2],"\u0423 \u043C\u043E\u0434\u0435\u043B\u0456 \u0433\u0440\u0443\u0448\u0430 \u043C\u0430\u0454 \u0432\u0438\u0434\u043E\u0432\u0436\u0435\u043D\u0443 \u043A\u0440\u043E\u043D\u0443 \u0442\u0430 \u0436\u043E\u0432\u0442\u043E-\u0437\u0435\u043B\u0435\u043D\u0456 \u043F\u043B\u043E\u0434\u0438."),a("birch","\u0411\u0435\u0440\u0435\u0437\u0430","Betula pendula",r,"#82a846",[5,10.4],[1.5,3],"\u0414\u043B\u044F \u0431\u0435\u0440\u0435\u0437\u0438 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u043D\u0456 \u0441\u0432\u0456\u0442\u043B\u0438\u0439 \u0441\u0442\u043E\u0432\u0431\u0443\u0440 \u0456 \u0437\u0432\u0438\u0441\u043B\u0456 \u0433\u0456\u043B\u043A\u0438.",{light:e,soil:n}),a("rowan","\u0413\u043E\u0440\u043E\u0431\u0438\u043D\u0430 \u0437\u0432\u0438\u0447\u0430\u0439\u043D\u0430","Sorbus aucuparia",r,"#689343",[5,8],[1.4,2.3],"\u0417\u0430\u043B\u0438\u0448\u0442\u0435 \u043C\u0456\u0441\u0446\u0435 \u0434\u043B\u044F \u0448\u0438\u0440\u043E\u043A\u043E\u0457 \u043A\u0440\u043E\u043D\u0438 \u0437 \u043F\u043E\u043C\u0430\u0440\u0430\u043D\u0447\u0435\u0432\u0438\u043C\u0438 \u0433\u0440\u043E\u043D\u0430\u043C\u0438.",{soil:"\u0421\u0432\u0456\u0436\u0438\u0439 \u0491\u0440\u0443\u043D\u0442"}),a("magnolia","\u041C\u0430\u0433\u043D\u043E\u043B\u0456\u044F","Magnolia",r,"#83a254",[3.6,3.8],[1.2,1.5],"\u041E\u0440\u0456\u0454\u043D\u0442\u0438\u0440 \u0434\u043B\u044F \u043C\u043E\u0434\u0435\u043B\u0456 \u2014 \u043C\u0430\u0433\u043D\u043E\u043B\u0456\u044F \u0437\u0456\u0440\u0447\u0430\u0441\u0442\u0430. \u0423\u0442\u043E\u0447\u043D\u0456\u0442\u044C \u0440\u043E\u0437\u043C\u0456\u0440\u0438 \u0441\u0432\u043E\u0433\u043E \u0441\u043E\u0440\u0442\u0443.",{light:e,soil:n}),a("spruce","\u042F\u043B\u0438\u043D\u0430","Picea abies",o,"#33725a",[3.6,7.69],[1,1.6],"\u0423 \u043C\u043E\u0434\u0435\u043B\u0456 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u044F\u0440\u0443\u0441\u043D\u0443 \u043A\u0440\u043E\u043D\u0443 \u0437\u0456 \u0437\u0432\u0438\u0441\u043B\u0438\u043C\u0438 \u043A\u0440\u0430\u044F\u043C\u0438 \u0433\u0456\u043B\u043E\u043A.",{soil:n}),a("conica","\u042F\u043B\u0438\u043D\u0430 \u043A\u0430\u043D\u0430\u0434\u0441\u044C\u043A\u0430 \xAB\u041A\u043E\u043D\u0456\u043A\u0430\xBB","Picea glauca \u2018Conica\u2019",o,"#589e61",[1.6,3],[.6,.9],"\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430 \u044F\u043B\u0438\u043D\u0430 \u0437\u0456 \u0449\u0456\u043B\u044C\u043D\u043E\u044E \u043A\u043E\u043D\u0456\u0447\u043D\u043E\u044E \u043A\u0440\u043E\u043D\u043E\u044E.",{alias:"\u041A\u0430\u043D\u0430\u0434\u0441\u044C\u043A\u0430 \u0441\u043E\u0441\u043D\u0430 \u0421\u043E\u0441\u043D\u0430 \u043A\u0430\u043D\u0430\u0434\u0441\u044C\u043A\u0430 \u041A\u043E\u043D\u0456\u043A\u0430"}),a("thuja","\u0422\u0443\u044F \u0437\u0430\u0445\u0456\u0434\u043D\u0430 \xAB\u0421\u043C\u0430\u0440\u0430\u0433\u0434\xBB","Thuja occidentalis \u2018Smaragd\u2019",o,"#22724b",[1.2,4],[.5,1.2],"\u0412\u0443\u0437\u044C\u043A\u0430 \u0432\u0456\u0447\u043D\u043E\u0437\u0435\u043B\u0435\u043D\u0430 \u043A\u0440\u043E\u043D\u0430 \u043F\u0456\u0434\u0445\u043E\u0434\u0438\u0442\u044C \u0434\u043B\u044F \u0436\u0438\u0432\u043E\u043F\u043B\u043E\u0442\u0443. \u041F\u0456\u0434 \u0447\u0430\u0441 \u043F\u043E\u0441\u0443\u0445\u0438 \u043F\u043E\u0442\u0440\u0456\u0431\u0435\u043D \u043F\u043E\u043B\u0438\u0432.",{light:e,soil:n}),a("larch","\u041C\u043E\u0434\u0440\u0438\u043D\u0430","Larix decidua",o,"#8ab64e",[5.6,12],[1.6,2.8],"\u041D\u0430 \u043F\u043B\u0430\u043D\u0456 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u0432 \u043B\u0456\u0442\u043D\u044C\u043E\u043C\u0443 \u0437\u0430\u0431\u0430\u0440\u0432\u043B\u0435\u043D\u043D\u0456.",{alias:"\u041C\u0443\u0434\u0440\u0438\u043D\u0430",soil:n});function l(f,p,x,m,g,v,M,y,w={}){Cc[f]={kind:"shrub",section:m,name:p,latin:x,diameter:g,height:v,color:M,tip:y,light:e,soil:t,...w}}let c="\u041A\u0443\u0449\u0456 \u0442\u0430 \u0433\u043E\u0440\u0456\u0445\u0438",h="\u041A\u0443\u0449\u0456",d="\u041B\u0456\u0430\u043D\u0438",u="\u0417\u043B\u0430\u043A\u0438";l("elder","\u0411\u0443\u0437\u0438\u043D\u0430 (\u043C\u0430\u043B\u0430)","Sambucus nigra",c,1.2,1.3,"#658943","\u041D\u0435\u0432\u0435\u043B\u0438\u043A\u0438\u0439 \u043A\u0443\u0449 \u0456\u0437 \u0442\u0435\u043C\u043D\u0438\u043C\u0438 \u0433\u0440\u043E\u043D\u0430\u043C\u0438.",{soil:n}),l("viburnum","\u041A\u0430\u043B\u0438\u043D\u0430 (\u0441\u0435\u0440\u0435\u0434\u043D\u044F)","Viburnum opulus",c,2,2.2,"#548344","\u0417\u0430\u043B\u0438\u0448\u0442\u0435 \u043C\u0456\u0441\u0446\u0435 \u0434\u043B\u044F \u0440\u043E\u0437\u043B\u043E\u0433\u0438\u0445 \u0433\u0456\u043B\u043E\u043A \u0456\u0437 \u0447\u0435\u0440\u0432\u043E\u043D\u0438\u043C\u0438 \u0433\u0440\u043E\u043D\u0430\u043C\u0438.",{soil:n}),l("hazel","\u041B\u0456\u0449\u0438\u043D\u0430","Corylus avellana",c,3.6,4,"#749444","\u0411\u0430\u0433\u0430\u0442\u043E\u0441\u0442\u043E\u0432\u0431\u0443\u0440\u043D\u0438\u0439 \u043A\u0443\u0449 \u0456\u0437 \u0448\u0438\u0440\u043E\u043A\u043E\u044E \u043A\u0440\u043E\u043D\u043E\u044E.",{alias:"\u0424\u0443\u043D\u0434\u0443\u043A"}),l("cotoneaster","\u041A\u0438\u0437\u0438\u043B\u044C\u043D\u0438\u043A","Cotoneaster",h,1.6,.6,"#346a46","\u041C\u043E\u0434\u0435\u043B\u044C \u043D\u0438\u0437\u044C\u043A\u043E\u0433\u043E \u043A\u0438\u0437\u0438\u043B\u044C\u043D\u0438\u043A\u0430 \u0437 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u0438\u043C\u0438 \u0433\u0456\u043B\u043A\u0430\u043C\u0438.",{alias:"\u041A\u0456\u0437\u0438\u043B\u044C\u043D\u0438\u043A"}),l("pyracantha","\u041F\u0456\u0440\u0430\u043A\u0430\u043D\u0442\u0430","Pyracantha",h,2,2.4,"#366846","\u0423 \u043C\u043E\u0434\u0435\u043B\u0456 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u043A\u0443\u0449 \u0437 \u044F\u0441\u043A\u0440\u0430\u0432\u0438\u043C\u0438 \u043F\u043E\u043C\u0430\u0440\u0430\u043D\u0447\u0435\u0432\u0438\u043C\u0438 \u044F\u0433\u043E\u0434\u0430\u043C\u0438.",{alias:"\u041F\u0456\u0440\u043E\u043A\u0430\u043D\u0442\u0430"}),l("grape","\u0412\u0438\u043D\u043E\u0433\u0440\u0430\u0434","Vitis vinifera",d,1.6,2,"#789739","\u041E\u0434\u043D\u0430 \u043B\u043E\u0437\u0430. \u0414\u043B\u044F \u0446\u0456\u043B\u043E\u0433\u043E \u0440\u044F\u0434\u0443 \u0432\u0438\u0431\u0435\u0440\u0456\u0442\u044C \xAB\u0421\u0430\u0434 \u0456 \u0433\u043E\u0440\u043E\u0434\xBB \u2192 \xAB\u0428\u043F\u0430\u043B\u0435\u0440\u0430\xBB.",{light:i}),l("wisteriaSmall","\u0413\u043B\u0456\u0446\u0438\u043D\u0456\u044F (\u043C\u0430\u043B\u0430)","Wisteria",d,1,1.4,"#aa7bd4","\u041C\u043E\u043B\u043E\u0434\u0430 \u043B\u0456\u0430\u043D\u0430 \u0437\u0456 \u0437\u0432\u0438\u0441\u043B\u0438\u043C\u0438 \u043A\u0438\u0442\u0438\u0446\u044F\u043C\u0438.",{alias:"\u0412\u0456\u0441\u0442\u0435\u0440\u0456\u044F"}),l("wisteria","\u0413\u043B\u0456\u0446\u0438\u043D\u0456\u044F (\u0441\u0435\u0440\u0435\u0434\u043D\u044F)","Wisteria",d,2.4,2.8,"#9463c9","\u0420\u043E\u0437\u043B\u043E\u0433\u0430 \u043B\u0456\u0430\u043D\u0430 \u0434\u043B\u044F \u043F\u0435\u0440\u0433\u043E\u043B\u0438 \u0430\u0431\u043E \u0456\u043D\u0448\u043E\u0457 \u043E\u043F\u043E\u0440\u0438.",{alias:"\u0412\u0456\u0441\u0442\u0435\u0440\u0456\u044F"}),l("veitchii","\u0414\u0456\u0432\u043E\u0447\u0438\u0439 \u0432\u0438\u043D\u043E\u0433\u0440\u0430\u0434 \xAB\u0412\u0456\u0447\u0456\xBB (\u043C\u0430\u043B\u0438\u0439)","Parthenocissus tricuspidata \u2018Veitchii\u2019",d,.8,1.2,"#b74637","\u0414\u0456\u0432\u043E\u0447\u0438\u0439 \u0432\u0438\u043D\u043E\u0433\u0440\u0430\u0434 \u0442\u0440\u0438\u0437\u0430\u0433\u043E\u0441\u0442\u0440\u0435\u043D\u0438\u0439 \u0432 \u043E\u0441\u0456\u043D\u043D\u044C\u043E\u043C\u0443 \u0437\u0430\u0431\u0430\u0440\u0432\u043B\u0435\u043D\u043D\u0456.",{alias:"\u0412\u0456\u0447\u0456 \u043C\u0430\u043B\u0438\u0439"}),l("actinidia","\u0410\u043A\u0442\u0438\u043D\u0456\u0434\u0456\u044F","Actinidia",d,1.8,2.6,"#6c9d44","\u0414\u0456\u0430\u043C\u0435\u0442\u0440 \u043F\u043E\u0437\u043D\u0430\u0447\u0430\u0454 \u0448\u0438\u0440\u0438\u043D\u0443 \u043B\u0456\u0430\u043D\u0438 \u043D\u0430 \u043E\u043F\u043E\u0440\u0456.",{soil:n}),l("miscanthus","\u041C\u0456\u0441\u043A\u0430\u043D\u0442\u0443\u0441","Miscanthus",u,1.3,1.9,"#97a449","\u041E\u0434\u043D\u0430 \u043A\u0443\u0440\u0442\u0438\u043D\u0430 \u0437 \u0432\u0438\u0441\u043E\u043A\u0438\u043C\u0438 \u0441\u0432\u0456\u0442\u043B\u0438\u043C\u0438 \u0432\u043E\u043B\u043E\u0442\u044F\u043C\u0438.",{alias:"\u041C\u0456\u0441\u043A\u0430\u043D\u0442\u0443\u0441\u0438",light:i}),l("pennisetum","\u041F\u0435\u043D\u0456\u0441\u0435\u0442\u0443\u043C","Pennisetum",u,.9,.8,"#a1a444","\u041E\u0434\u043D\u0430 \u043A\u0443\u0440\u0442\u0438\u043D\u0430 \u0437 \u043F\u0443\u0445\u043D\u0430\u0441\u0442\u0438\u043C\u0438 \u043A\u043E\u043B\u043E\u0441\u043A\u0430\u043C\u0438.",{alias:"\u041F\u0435\u043D\u0456\u0441\u0435\u0442\u0443\u043C\u0438 \u041F\u0435\u043D\u043D\u0456\u0441\u0435\u0442\u0443\u043C \u041F\u0435\u043D\u043D\u0456\u0441\u0435\u0442\u0443\u043C\u0438 \u041F\u0435\u0440\u0438\u0441\u0442\u043E\u0449\u0435\u0442\u0438\u043D\u043D\u0438\u043A Cenchrus",light:i}),l("periwinkle","\u0411\u0430\u0440\u0432\u0456\u043D\u043E\u043A","Vinca minor","\u0411\u0430\u0433\u0430\u0442\u043E\u0440\u0456\u0447\u043D\u0438\u043A\u0438",1,.15,"#397756","\u041D\u0438\u0437\u044C\u043A\u0438\u0439 \u043F\u043E\u043A\u0440\u0438\u0432 \u0456\u0437 \u0441\u0438\u043D\u0456\u043C\u0438 \u043A\u0432\u0456\u0442\u0430\u043C\u0438. \u0414\u0456\u0430\u043C\u0435\u0442\u0440 \u0437\u0430\u0434\u0430\u0454 \u0440\u043E\u0437\u043C\u0456\u0440 \u043E\u0434\u043D\u0456\u0454\u0457 \u043F\u043B\u044F\u043C\u0438.",{perennial:!0,light:"\u041F\u0456\u0432\u0442\u0456\u043D\u044C \u0430\u0431\u043E \u0442\u0456\u043D\u044C"})})();typeof Pc<"u"&&(Pc.exports=Cc)});var mc=Ld((OT,Tu)=>{var vb=(()=>{let i={gable:"\u0414\u0432\u043E\u0441\u0445\u0438\u043B\u0438\u0439",shed:"\u041E\u0434\u043D\u043E\u0441\u0445\u0438\u043B\u0438\u0439",hip:"\u0412\u0430\u043B\u044C\u043C\u043E\u0432\u0438\u0439",flat:"\u041F\u043B\u043E\u0441\u043A\u0438\u0439"},e=5.1695;function t(s){return s.roofType===void 0&&s.roofRiseM===void 0?!0:s.kind!=="house"||s.roofType!==void 0&&(typeof s.roofType!="string"||!Object.hasOwn(i,s.roofType))?!1:s.roofRiseM===void 0||s.roofType!=="flat"&&Number.isFinite(s.roofRiseM)&&s.roofRiseM>0&&s.roofRiseM<(s.heightM??e)}function n(s){if(s.roofType===void 0&&s.roofRiseM===void 0)return null;let r=s.roofType??"gable",o=s.heightM??e,a=r==="flat"?0:s.roofRiseM??o/(r==="shed"?6:3);return{type:r,height:o,rise:a,eaves:o-a}}return{types:i,defaultHeight:e,valid:t,profile:n}})();typeof Tu<"u"&&(Tu.exports=vb)});var Ac=fs(Br(),1);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ts={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lf=0,bh=1,Df=2;var Ps=1,Nf=2,yr=3,ai=0,pn=1,Ft=2,Is=0,vr=1,Sh=2,wh=3,Th=4,Uf=5;var Ls=100,Of=101,Ff=102,Bf=103,kf=104,zf=200,Gf=201,Vf=202,Hf=203,Ah=204,Eh=205,Wf=206,Xf=207,qf=208,Yf=209,Zf=210,Kf=211,jf=212,Jf=213,$f=214,Va=0,Ha=1,Wa=2,Qs=3,Xa=4,qa=5,Ya=6,Za=7,Rh=0,Qf=1,ep=2,li=0,Ch=1,Ph=2,Ih=3,Lh=4,Dh=5,Nh=6,Uh=7,oh="attached",tp="detached",Oh=300,Ni=301,is=302,Po=303,Io=304,Ln=1e3,gn=1001,Zi=1002,At=1003,Mr=1004;var Lo=1005;var Lt=1006,_l=1007;var Un=1008;var bn=1009,Fh=1010,Bh=1011,br=1012,yl=1013,Kn=1014,an=1015,jn=1016,vl=1017,Ml=1018,Ds=1020,kh=35902,zh=35899,Gh=1021,Vh=1022,On=1023,ii=1026,ci=1027,bl=1028,Sl=1029,ss=1030,wl=1031;var Tl=1033,Do=33776,No=33777,Uo=33778,Oo=33779,Al=35840,El=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Dl=37488,Nl=37489,Fo=37490,Ul=37491,Ol=37808,Fl=37809,Bl=37810,kl=37811,zl=37812,Gl=37813,Vl=37814,Hl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,Kl=37821,jl=36492,Jl=36494,$l=36495,Ql=36283,ec=36284,Bo=36285,tc=36286;var ys=2300,vs=2301,za=2302,ah=2303,lh=2400,ch=2401,hh=2402,np=2500;var Hh=0,ko=1,Sr=2,ip=3200;var nc=0,sp=1,Ui="",Rt="srgb",dn="srgb-linear",eo="linear",vt="srgb";var Ga=7680;var rp=519,op=512,ap=513,lp=514,Wh=515,cp=516,hp=517,Xh=518,qh=519,Yh=35044;var Zh="300 es",Pn=2e3,er=2001;function gg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var xg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xg.Float16Array=Float16Array);function _g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function up(){let i=tr("canvas");return i.style.display="block",i}var Dd={},nr=null;function to(...i){let e="THREE."+i.shift();nr?nr("log",e,...i):console.log(e,...i)}function dp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=dp(i);let e="THREE."+i.shift();if(nr)nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=dp(i);let e="THREE."+i.shift();if(nr)nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function In(...i){let e=i.join(" ");e in Dd||(Dd[e]=!0,Ve(...i))}function fp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pp={[Va]:Va,[Wa]:Ya,[Xa]:Xa,[Qs]:qa,[Ha]:Ha,[Ya]:Wa,[Za]:Za,[qa]:Qs},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nd=1234567,jr=Math.PI/180,Ms=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function yg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vg(i,e,t){return i!==e?(t-i)/(e-i):0}function Jr(i,e,t){return(1-t)*i+t*e}function Mg(i,e,t,n){return Jr(i,e,1-Math.exp(-t*n))}function bg(i,e=1){return e-Math.abs(Kh(i,e*2)-e)}function Sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ag(i,e){return i+Math.random()*(e-i)}function Eg(i){return i*(.5-Math.random())}function Rg(i){i!==void 0&&(Nd=i);let e=Nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cg(i){return i*jr}function Pg(i){return i*Ms}function Ig(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Lg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function zo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wr={DEG2RAD:jr,RAD2DEG:Ms,generateUUID:Jn,clamp:tt,euclideanModulo:Kh,mapLinear:yg,inverseLerp:vg,lerp:Jr,damp:Mg,pingpong:bg,smoothstep:Sg,smootherstep:wg,randInt:Tg,randFloat:Ag,randFloatSpread:Eg,seededRandom:Rg,degToRad:Cg,radToDeg:Pg,isPowerOfTwo:Ig,ceilPowerOfTwo:Lg,floorPowerOfTwo:zo,setQuaternionFromProperEuler:Dg,normalize:Jh,denormalize:jh},iu=class iu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};iu.prototype.isVector2=!0;var oe=iu,zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-a*f,e[t+2]=c*p+h*f+a*u-l*d,e[t+3]=h*p-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},su=class su{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};su.prototype.isVector3=!0;var D=su,Ic=new D,Ud=new zt,ru=class ru{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],M=s[4],y=s[7],w=s[2],S=s[5],_=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*m+a*M+l*S,r[6]=o*g+a*y+l*_,r[1]=c*x+h*v+d*w,r[4]=c*m+h*M+d*S,r[7]=c*g+h*y+d*_,r[2]=u*x+f*v+p*w,r[5]=u*m+f*M+p*S,r[8]=u*g+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=t*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ru.prototype.isMatrix3=!0;var Xe=ru,Lc=new Xe,Od=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ng(){let i={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dn]:{primaries:e,whitePoint:n,transfer:eo,toXYZ:Od,fromXYZ:Fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Od,fromXYZ:Fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var ot=Ng();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=tr("canvas")),Bs.width=e.width,Bs.height=e.height;let s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ug=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Jn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dc(s[o].image)):r.push(Dc(s[o]))}else r=Dc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Og=0,Nc=new D,Wt=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gn,s=gn,r=Lt,o=Un,a=On,l=bn,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Jn(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case Zi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case Zi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Oh;Wt.DEFAULT_ANISOTROPY=1;var ou=class ou{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(g+1)/2,S=(h+u)/4,_=(d+x)/4,b=(p+m)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ou.prototype.isVector4=!0;var mt=ou,ja=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},no=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xl=class xl{constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,p,x,m)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fg,e,Bg)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Hi.crossVectors(n,wn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Hi.crossVectors(n,wn)),Hi.normalize(),la.crossVectors(wn,Hi),s[0]=Hi.x,s[4]=la.x,s[8]=wn.x,s[1]=Hi.y,s[5]=la.y,s[9]=wn.y,s[2]=Hi.z,s[6]=la.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],w=n[15],S=s[0],_=s[4],b=s[8],R=s[12],E=s[1],U=s[5],H=s[9],N=s[13],K=s[2],$=s[6],ne=s[10],B=s[14],Z=s[3],z=s[7],ie=s[11],ue=s[15];return r[0]=o*S+a*E+l*K+c*Z,r[4]=o*_+a*U+l*$+c*z,r[8]=o*b+a*H+l*ne+c*ie,r[12]=o*R+a*N+l*B+c*ue,r[1]=h*S+d*E+u*K+f*Z,r[5]=h*_+d*U+u*$+f*z,r[9]=h*b+d*H+u*ne+f*ie,r[13]=h*R+d*N+u*B+f*ue,r[2]=p*S+x*E+m*K+g*Z,r[6]=p*_+x*U+m*$+g*z,r[10]=p*b+x*H+m*ne+g*ie,r[14]=p*R+x*N+m*B+g*ue,r[3]=v*S+M*E+y*K+w*Z,r[7]=v*_+M*U+y*$+w*z,r[11]=v*b+M*H+y*ne+w*ie,r[15]=v*R+M*N+y*B+w*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*f-c*u,M=a*f-c*d,y=a*u-l*d,w=o*f-c*h,S=o*u-l*h,_=o*d-a*h;return t*(x*v-m*M+g*y)-n*(p*v-m*w+g*S)+s*(p*M-x*w+g*_)-r*(p*y-x*S+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*a-n*o,M=t*l-s*o,y=t*c-r*o,w=n*l-s*a,S=n*c-r*a,_=s*c-r*l,b=h*x-d*p,R=h*m-u*p,E=h*g-f*p,U=d*m-u*x,H=d*g-f*x,N=u*g-f*m,K=v*N-M*H+y*U+w*E-S*R+_*b;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/K;return e[0]=(a*N-l*H+c*U)*$,e[1]=(s*H-n*N-r*U)*$,e[2]=(x*_-m*S+g*w)*$,e[3]=(u*S-d*_-f*w)*$,e[4]=(l*E-o*N-c*R)*$,e[5]=(t*N-s*E+r*R)*$,e[6]=(m*y-p*_-g*M)*$,e[7]=(h*_-u*y+f*M)*$,e[8]=(o*H-a*E+c*b)*$,e[9]=(n*E-t*H-r*b)*$,e[10]=(p*S-x*y+g*v)*$,e[11]=(d*y-h*S-f*v)*$,e[12]=(a*R-o*U-l*b)*$,e[13]=(t*U-n*R+s*b)*$,e[14]=(x*M-p*w-m*v)*$,e[15]=(h*w-d*M+u*v)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,m=o*d,g=a*d,v=l*c,M=l*h,y=l*d,w=n.x,S=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+y)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(u+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+M)*_,s[9]=(m-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ks.set(s[0],s[1],s[2]).length(),a=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,h=1/a,d=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Pn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Pn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===er)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Pn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===er)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};xl.prototype.isMatrix4=!0;var Qe=xl,ks=new D,Gn=new Qe,Fg=new D(0,0,0),Bg=new D(1,1,1),Hi=new D,la=new D,wn=new D,Bd=new Qe,kd=new zt,bi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kd.setFromEuler(this),this.setFromQuaternion(kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kg=0,zd=new D,zs=new zt,mi=new Qe,ca=new D,kr=new D,zg=new D,Gg=new zt,Gd=new D(1,0,0),Vd=new D(0,1,0),Hd=new D(0,0,1),Wd={type:"added"},Vg={type:"removed"},Gs={type:"childadded",child:null},Uc={type:"childremoved",child:null},Oc=!0,Fc=!0,Ct=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new bi,n=new zt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Xe}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Oc,this.matrixWorldAutoUpdate=Fc,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Hd,e)}translateOnAxis(e,t){return zd.copy(e).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(kr,ca,this.up):mi.lookAt(ca,kr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(mi),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wd),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vg),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wd),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,Gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc=e}};Ct.DEFAULT_UP=new D(0,1,0);var St=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Kh(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bc(o,r,e+1/3),this.g=Bc(o,r,e),this.b=Bc(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=mp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return ot.workingToColorSpace(rn.copy(this),e),Math.round(tt(rn.r*255,0,255))*65536+Math.round(tt(rn.g*255,0,255))*256+Math.round(tt(rn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Rt){ot.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(ps),Vn.s===0&&(Vn.h=ps.h),ps.s===0&&(ps.h=Vn.h);let n=Jr(Vn.h,ps.h,t),s=Jr(Vn.s,ps.s,t),r=Jr(Vn.l,ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new He;He.NAMES=mp;var bs=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new D,gi=new D,kc=new D,xi=new D,Vs=new D,Hs=new D,Xd=new D,zc=new D,Gc=new D,Vc=new D,Hc=new mt,Wc=new mt,Xc=new mt,io=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),gi.subVectors(n,t),kc.subVectors(e,t);let o=Hn.dot(Hn),a=Hn.dot(gi),l=Hn.dot(kc),c=gi.dot(gi),h=gi.dot(kc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Hc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),gi.subVectors(e,t),Hn.cross(gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Hn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,n),Hs.subVectors(r,n),zc.subVectors(e,n);let l=Vs.dot(zc),c=Hs.dot(zc);if(l<=0&&c<=0)return t.copy(n);Gc.subVectors(e,s);let h=Vs.dot(Gc),d=Hs.dot(Gc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Vs,o);Vc.subVectors(e,r);let f=Vs.dot(Vc),p=Hs.dot(Vc);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Hs,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Xd.subVectors(r,s),a=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(Xd,a);let g=1/(m+x+u);return o=x*g,a=u*g,t.copy(n).addScaledVector(Vs,o).addScaledVector(Hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zr),ua.subVectors(this.max,zr),Ws.subVectors(e.a,zr),Xs.subVectors(e.b,zr),qs.subVectors(e.c,zr),!qc(Wg,Ws,Xs,qs,ua)))return!1;Wi.subVectors(Xs,Ws),Xi.subVectors(qs,Xs),ms.subVectors(Ws,qs);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ms.z,ms.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ms.z,0,-ms.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ms.y,ms.x,0];return qc(t,Ws,Xs,qs,ua)?(da.crossVectors(Wi,Xi),t=[da.x,da.y,da.z],qc(t,Ws,Xs,qs,ua)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new D,new D,new D,new D,new D,new D,new D,new D],Wn=new D,ha=new Qt,Ws=new D,Xs=new D,qs=new D,Wi=new D,Xi=new D,ms=new D,zr=new D,ua=new D,da=new D,gs=new D,Wg=[1,0,0,0,1,0,0,0,1];function qc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var kt=new D,fa=new oe,Xg=0,Jt=class extends Xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jh(e,this.array)}};var or=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ar=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},qg=new Qt,Gr=new D,Yc=new D,xn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Yc)),this.expandByPoint(Gr.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yg=0,Cn=new Qe,Zc=new Ct,Ys=new D,Tn=new Qt,Vr=new Qt,ei=new D,pa=new D,ma=new D,ht=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gg(e)?ar:or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Zc.lookAt(e),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(pa.addVectors(this.boundingBox.min,Tn.min),ma.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(pa),this.boundingBox.expandByPoint(ma)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(pa.addVectors(Tn.min,Vr.min),ma.addVectors(Tn.max,Vr.max),Tn.expandByPoint(pa),Tn.expandByPoint(ma)):(Tn.expandByPoint(Vr.min),Tn.expandByPoint(Vr.max))}Tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ei));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ei.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),ei.add(Ys)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;let h=new D,d=new D,u=new D,f=new oe,p=new oe,x=new oe,m=new D,g=new D;function v(R,E,U){c[R]=c[E]=c[U]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,U),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let H=1/(p.x*x.y-x.x*p.y);isFinite(H)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(H),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(H),a[R].add(m),a[E].add(m),a[U].add(m),l[R].add(g),l[E].add(g),l[U].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,E=M.length;R<E;++R){let U=M[R],H=U.start,N=U.count;for(let K=H,$=Math.min(e.count,H+N);K<$;K+=3)v(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let y=new D,w=new D,S=new D,_=new D;function b(R){S.fromBufferAttribute(s,R),_.copy(S);let E=a[R];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,E);let H=w.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,H)}for(let R=0,E=n.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Jt(u,h,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yh,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Jn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hn=new D,cr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ic(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){to("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){to("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jh(e,this.data.array)}},Kc=new D,Zg=new D,Kg=new Xe,un=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kc.subVectors(n,t).cross(Zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kg.getNormalMatrix(e),s=this.coplanarPoint(Kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jg=0,_n=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=vr,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ah,this.blendDst=Eh,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new D,jc=new D,ga=new D,xa=new D,si=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jc.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(jc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ga),a=xa.dot(this.direction),l=-xa.dot(ga),c=xa.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jc).addScaledVector(ga,u),f}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(h),_,b,R,E,U,H,N,K,$,ne,B,Z;if(y>=w&&y>=S?(R=l,H=d,$=p,Z=g,l>=0?(_=c,b=h,E=u,U=f,N=x,K=m,ne=v,B=M):(_=h,b=c,E=f,U=u,N=m,K=x,ne=M,B=v)):w>=S?(R=c,H=u,$=x,Z=v,c>=0?(_=h,b=l,E=f,U=d,N=m,K=p,ne=M,B=g):(_=l,b=h,E=d,U=f,N=p,K=m,ne=g,B=M)):(R=h,H=f,$=m,Z=M,h>=0?(_=l,b=c,E=d,U=u,N=p,K=x,ne=g,B=v):(_=c,b=l,E=u,U=d,N=x,K=p,ne=v,B=g)),R===0)return null;let z=_/R,ie=b/R,ue=1/R,be=E-z*H,We=U-ie*H,ce=N-z*$,Me=K-ie*$,Pe=ne-z*Z,Fe=B-ie*Z,P=Pe*Me-Fe*ce,C=be*Fe-We*Pe,L=ce*We-Me*be;if(s){if(P<0||C<0||L<0)return null}else if((P<0||C<0||L<0)&&(P>0||C>0||L>0))return null;let F=P+C+L;if(F===0)return null;let ae=ue*(P*H+C*$+L*Z);return(F>0?ae<0:ae>0)?null:this.at(ae/F,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yd=new Qe,xs=new si,_a=new xn,Zd=new D,ya=new D,va=new D,Ma=new D,Kd=new D,jd=new D,Jd=new D,ba=new oe,Sa=new oe,wa=new oe,Jc=new mt,Ta=new mt,$d=new D,Aa=new D,ft=class extends Ct{constructor(e=new ht,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ta.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Jc.fromBufferAttribute(o[c],t),a?Ta.addScaledVector(Jc,d):Ta.addScaledVector(Jc.sub(n),d))}n.add(Ta)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(_a.containsPoint(xs.origin)===!1&&(xs.intersectSphere(_a,Zd)===null||xs.origin.distanceToSquared(Zd)>(e.far-e.near)**2))&&(Yd.copy(r).invert(),xs.copy(e.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let S=a.getX(y),_=a.getX(y+1),b=a.getX(y+2);s=Ea(this,g,e,n,c,h,d,S,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=Ea(this,o,e,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let S=y,_=y+1,b=y+2;s=Ea(this,g,e,n,c,h,d,S,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,y=m+2;s=Ea(this,o,e,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jg(i,e,t,n,s,r,o,a){let l;if(e.side===pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ai,a),l===null)return null;Aa.copy(a),Aa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:i}}function Ea(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ya),i.getVertexAttribute("position",l,va),i.getVertexAttribute("position",c,Ma);let h=Jg(i,e,t,n,ya,va,Ma,$d);if(h){let d=new D;io.getBarycoord($d,ya,va,Ma,d),s&&(i.getVertexAttribute("uv",a,ba),i.getVertexAttribute("uv",l,Sa),i.getVertexAttribute("uv",c,wa),h.uv=new oe().addScaledVector(ba,d.x).addScaledVector(Sa,d.y).addScaledVector(wa,d.z)),r&&(i.getVertexAttribute("uv1",a,ba),i.getVertexAttribute("uv1",l,Sa),i.getVertexAttribute("uv1",c,wa),h.uv1=new oe().addScaledVector(ba,d.x).addScaledVector(Sa,d.y).addScaledVector(wa,d.z)),o&&(i.getVertexAttribute("normal",a,Kd),i.getVertexAttribute("normal",l,jd),i.getVertexAttribute("normal",c,Jd),h.normal=new D().addScaledVector(Kd,d.x).addScaledVector(jd,d.y).addScaledVector(Jd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};io.getNormal(ya,va,Ma,u.normal),h.face=u,h.barycoord=d}return h}var Hr=new mt,Qd=new mt,ef=new mt,tf=new mt,Wr=new mt,Ra=new D,$c=new xn,nf=new Qe,Qc=new si,so=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=oh,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$c.copy(this.boundingSphere),$c.applyMatrix4(s),e.ray.intersectsSphere($c)!==!1&&(nf.copy(s).invert(),Qc.copy(e.ray).applyMatrix4(nf),!(this.boundingBox!==null&&Qc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Wr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Wr),n.x=Wr.x,n.y=Wr.y,n.z=Wr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===tp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Qd.fromBufferAttribute(s.attributes.skinIndex,e),ef.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Hr.copy(t),t.set(0,0,0,0)):(Hr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ef.getComponent(r);if(o!==0){let a=Qd.getComponent(r);tf.copy(Hr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(tf,o)}}return t.isVector4&&(t.w=Hr.w),t.applyMatrix4(this.bindMatrixInverse)}},hr=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends Wt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=At,h=At,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sf=new Qe,$g=new Qe,ro=class i{constructor(e=[],t=[]){this.uuid=Jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:$g;sf.multiplyMatrices(a,t[r]),sf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ki(t,e,e,On,an);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ve("Skeleton: No bone found with UUID:",r),o=new hr),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Si=class extends Jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new Qe,rf=new Qe,Ca=[],of=new Qt,Qg=new Qe,Xr=new ft,qr=new xn,wi=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),of.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),qr.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),rf.multiplyMatrices(n,Zs),Xr.matrixWorld=rf,Xr.raycast(e,Ca);for(let o=0,a=Ca.length;o<a;o++){let l=Ca[o];l.instanceId=r,l.object=this,t.push(l)}Ca.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,bl,an));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new xn,e0=new oe(.5,.5),Pa=new D,ji=class{constructor(e=new un,t=new un,n=new un,s=new un,r=new un,o=new un){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,g-p,w-v).normalize(),s[1].setComponents(c+o,f+h,g+p,w+v).normalize(),s[2].setComponents(c+a,f+d,g+x,w+M).normalize(),s[3].setComponents(c-a,f-d,g-x,w-M).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,g-m,w-y).normalize();else if(s[4].setComponents(c-l,f-u,g-m,w-y).normalize(),t===Pn)s[5].setComponents(c+l,f+u,g+m,w+y).normalize();else if(t===er)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=e0.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pa.x=s.normal.x>0?e.max.x:e.min.x,Pa.y=s.normal.y>0?e.max.y:e.min.y,Pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new Qe,$a=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Dn=class extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qa=new D,el=new D,lf=new Qe,Yr=new si,Ia=new xn,eh=new D,cf=new D,Ss=class extends Ct{constructor(e=new ht,t=new Dn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qa.fromBufferAttribute(t,s-1),el.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qa.distanceTo(el);e.setAttribute("lineDistance",new Ze(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;lf.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(lf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),M=La(this,e,Yr,l,g,v,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=La(this,e,Yr,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=La(this,e,Yr,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=La(this,e,Yr,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function La(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Qa.fromBufferAttribute(a,s),el.fromBufferAttribute(a,r),t.distanceSqToSegment(Qa,el,eh,cf)>n)return;eh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(eh);if(!(c<e.near||c>e.far))return{distance:c,point:cf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var hf=new D,uf=new D,ws=class extends Ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hf.fromBufferAttribute(t,s),uf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hf.distanceTo(uf);e.setAttribute("lineDistance",new Ze(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ti=class extends Ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ai=class extends _n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},df=new Qe,uh=new si,Da=new xn,Na=new D,Ji=class extends Ct{constructor(e=new ht,t=new Ai){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;df.copy(s).invert(),uh.copy(e.ray).applyMatrix4(df);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);Na.fromBufferAttribute(d,m),ff(Na,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)Na.fromBufferAttribute(d,p),ff(Na,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ff(i,e,t,n,s,r,o){let a=uh.distanceSqToPoint(i);if(a<t){let l=new D;uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var oo=class extends Wt{constructor(e=[],t=Ni,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qn=class extends Wt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends Wt{constructor(e,t,n=Kn,s,r,o,a=At,l=At,c,h=ii,d=1){if(h!==ii&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ao=class extends Ei{constructor(e,t=Kn,n=Ni,s,r,o=At,a=At,l,c=ii){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lo=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function p(x,m,g,v,M,y,w,S,_,b,R){let E=y/_,U=w/b,H=y/2,N=w/2,K=S/2,$=_+1,ne=b+1,B=0,Z=0,z=new D;for(let ie=0;ie<ne;ie++){let ue=ie*U-N;for(let be=0;be<$;be++){let We=be*E-H;z[x]=We*v,z[m]=ue*M,z[g]=K,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[g]=S>0?1:-1,h.push(z.x,z.y,z.z),d.push(be/_),d.push(1-ie/b),B+=1}}for(let ie=0;ie<b;ie++)for(let ue=0;ue<_;ue++){let be=u+ue+$*ie,We=u+ue+$*(ie+1),ce=u+(ue+1)+$*(ie+1),Me=u+(ue+1)+$*ie;l.push(be,We,Me),l.push(We,ce,Me),Z+=6}a.addGroup(f,Z,R),f+=Z,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var co=class i extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$i=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(f,2));function v(){let y=new D,w=new D,S=0,_=(t-e)/n;for(let b=0;b<=r;b++){let R=[],E=b/r,U=E*(t-e)+e;for(let H=0;H<=s;H++){let N=H/s,K=N*l+a,$=Math.sin(K),ne=Math.cos(K);w.x=U*$,w.y=-E*n+m,w.z=U*ne,d.push(w.x,w.y,w.z),y.set($,_,ne).normalize(),u.push(y.x,y.y,y.z),f.push(N,1-E),R.push(p++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let E=x[R][b],U=x[R+1][b],H=x[R+1][b+1],N=x[R][b+1];(e>0||R!==0)&&(h.push(E,U,N),S+=3),(t>0||R!==r-1)&&(h.push(U,H,N),S+=3)}c.addGroup(g,S,0),g+=S}function M(y){let w=p,S=new oe,_=new D,b=0,R=y===!0?e:t,E=y===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*E,0),u.push(0,E,0),f.push(.5,.5),p++;let U=p;for(let H=0;H<=s;H++){let K=H/s*l+a,$=Math.cos(K),ne=Math.sin(K);_.x=R*ne,_.y=m*E,_.z=R*$,d.push(_.x,_.y,_.z),u.push(0,E,0),S.x=$*.5+.5,S.y=ne*.5*E+.5,f.push(S.x,S.y),p++}for(let H=0;H<s;H++){let N=w+H,K=U+H;y===!0?h.push(K,K+1,N):h.push(K+1,K,N),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var tl=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(r.slice(),3)),this.setAttribute("uv",new Ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new D,y=new D,w=new D;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],y),f(t[S+2],w),l(M,y,w,v)}function l(v,M,y,w){let S=w+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let R=v.clone().lerp(y,b/S),E=M.clone().lerp(y,b/S),U=S-b;for(let H=0;H<=U;H++)H===0&&b===S?_[b][H]=R:_[b][H]=R.clone().lerp(E,H/U)}for(let b=0;b<S;b++)for(let R=0;R<2*(S-b)-1;R++){let E=Math.floor(R/2);R%2===0?(u(_[b][E+1]),u(_[b+1][E]),u(_[b][E])):(u(_[b][E+1]),u(_[b+1][E+1]),u(_[b+1][E]))}}function c(v){let M=new D;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new D;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(y,1-w)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],w=o[v+4],S=Math.max(M,y,w),_=Math.min(M,y,w);S>.9&&_<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let v=new D,M=new D,y=new D,w=new D,S=new oe,_=new oe,b=new oe;for(let R=0,E=0;R<r.length;R+=9,E+=6){v.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),S.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),b.set(o[E+4],o[E+5]),w.copy(v).add(M).add(y).divideScalar(3);let U=m(w);x(S,E+0,v,U),x(_,E+2,M,U),x(b,E+4,y,U)}}function x(v,M,y,w){w<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new oe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Qe;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(tt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(tt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends En{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nl=class extends ur{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var pf=new D,mf=new D,th=new $h,nh=new $h,ih=new $h,dr=class extends En{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(mf.subVectors(s[0],s[1]).add(s[0]),c=mf);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),th.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),nh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),ih.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(th.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),nh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ih.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(th.calc(l),nh.calc(l),ih.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function t0(i,e){let t=1-i;return t*t*e}function n0(i,e){return 2*(1-i)*i*e}function i0(i,e){return i*i*e}function $r(i,e,t,n){return t0(i,e)+n0(i,t)+i0(i,n)}function s0(i,e){let t=1-i;return t*t*t*e}function r0(i,e){let t=1-i;return 3*t*t*i*e}function o0(i,e){return 3*(1-i)*i*i*e}function a0(i,e){return i*i*i*e}function Qr(i,e,t,n,s){return s0(i,e)+r0(i,t)+o0(i,n)+a0(i,s)}var ho=class extends En{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,s.x,r.x,o.x,a.x),Qr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},il=class extends En{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,s.x,r.x,o.x,a.x),Qr(e,s.y,r.y,o.y,a.y),Qr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uo=class extends En{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends En{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fo=class extends En{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set($r(e,s.x,r.x,o.x),$r(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends En{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set($r(e,s.x,r.x,o.x),$r(e,s.y,r.y,o.y),$r(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends En{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(gf(a,l.x,c.x,h.x,d.x),gf(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:dr,CubicBezierCurve:ho,CubicBezierCurve3:il,EllipseCurve:ur,LineCurve:uo,LineCurve3:sl,QuadraticBezierCurve:fo,QuadraticBezierCurve3:po,SplineCurve:mo}),ol=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},vn=class extends ol{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new uo(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new fo(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ho(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new mo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ur(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},en=class extends vn{constructor(e){super(e),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new vn().fromJSON(s))}return this}};function l0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=f0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return go(r,o,t,a,l,c,0),o}function gp(i,e,t,n,s){let r;if(s===w0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=xf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=xf(o/n|0,i[o],i[o+1],r);return r&&fr(r,r.next)&&(_o(r),r=r.next),r}function Ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fr(t,t.next)||It(t.prev,t,t.next)===0)){if(_o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function go(i,e,t,n,s,r,o){if(!i)return;!o&&r&&_0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?h0(i,n,s,r):c0(i)){e.push(l.i,i.i,c.i),_o(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=u0(Ts(i),e),go(i,e,t,n,s,r,2)):o===2&&d0(i,e,t,n,s,r):go(Ts(i),e,t,n,s,r,1);break}}}function c0(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Zr(s,a,r,l,o,c,p.x,p.y)&&It(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function h0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(It(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),g=dh(f,p,e,t,n),v=dh(x,m,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Zr(a,h,l,d,c,u,M.x,M.y)&&It(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Zr(a,h,l,d,c,u,y.x,y.y)&&It(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Zr(a,h,l,d,c,u,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Zr(a,h,l,d,c,u,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function u0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!fr(n,s)&&_p(n,t,t.next,s)&&xo(n,s)&&xo(s,n)&&(e.push(n.i,t.i,s.i),_o(t),_o(t.next),t=i=s),t=t.next}while(t!==i);return Ts(t)}function d0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&M0(o,a)){let l=yp(o,a);o=Ts(o,o.next),l=Ts(l,l.next),go(o,e,t,n,s,r,0),go(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function f0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=gp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(v0(c))}s.sort(p0);for(let r=0;r<s.length;r++)t=m0(s[r],t);return t}function p0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function m0(i,e){let t=g0(i,e);if(!t)return e;let n=yp(t,i);return Ts(n,n.next),Ts(t,t.next)}function g0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(fr(i,t))return t;do{if(fr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&xp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);xo(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&x0(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function x0(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function _0(i,e,t,n){let s=i;do s.z===0&&(s.z=dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y0(s)}function y0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function v0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Zr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&xp(i,e,t,n,s,r,o,a)}function M0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!b0(i,e)&&(xo(i,e)&&xo(e,i)&&S0(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||fr(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fr(i,e){return i.x===e.x&&i.y===e.y}function _p(i,e,t,n){let s=Oa(It(i,e,t)),r=Oa(It(i,e,n)),o=Oa(It(t,n,i)),a=Oa(It(t,n,e));return!!(s!==r&&o!==a||s===0&&Ua(i,t,e)||r===0&&Ua(i,n,e)||o===0&&Ua(t,i,n)||a===0&&Ua(t,e,n))}function Ua(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oa(i){return i>0?1:i<0?-1:0}function b0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_p(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xo(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function S0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yp(i,e){let t=fh(i.i,i.x,i.y),n=fh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xf(i,e,t,n){let s=fh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ph=class{static triangulate(e,t,n=2){return l0(e,t,n)}},jt=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_f(e),yf(n,e);let o=e.length;t.forEach(_f);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,yf(n,t[l]);let a=ph.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _f(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var As=class i extends ht{constructor(e=new en([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:T0,M,y=!1,w,S,_,b;if(g){M=g.getSpacedPoints(h),y=!0,u=!1;let O=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,O),S=new D,_=new D,b=new D}u||(m=0,f=0,p=0,x=0);let R=a.extractPoints(c),E=R.shape,U=R.holes;!jt.isClockWise(E)&&(E=E.reverse());for(let O=0,G=U.length;O<G;O++){let V=U[O];jt.isClockWise(V)&&(U[O]=V.reverse())}function N(O){let V=10000000000000001e-36,j=O[0];for(let J=1;J<=O.length;J++){let le=J%O.length,de=O[le],q=de.x-j.x,X=de.y-j.y,ge=q*q+X*X,W=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(j.x),Math.abs(j.y)),nt=V*W*W;if(ge<=nt){O.splice(le,1),J--;continue}j=de}}N(E),U.forEach(N);let K=U.length,$=E;for(let O=0;O<K;O++){let G=U[O];E=E.concat(G)}function ne(O,G,V){return G||Ke("ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(G,V)}let B=E.length;function Z(O,G,V){let j,J,le,de=O.x-G.x,q=O.y-G.y,X=V.x-O.x,ge=V.y-O.y,W=de*de+q*q,nt=de*ge-q*X;if(Math.abs(nt)>Number.EPSILON){let et=Math.sqrt(W),lt=Math.sqrt(X*X+ge*ge),_e=G.x-q/et,xt=G.y+de/et,qe=V.x-ge/lt,je=V.y+X/lt,I=((qe-_e)*ge-(je-xt)*X)/(de*ge-q*X);j=_e+de*I-O.x,J=xt+q*I-O.y;let T=j*j+J*J;if(T<=2)return new oe(j,J);le=Math.sqrt(T/2)}else{let et=!1;de>Number.EPSILON?X>Number.EPSILON&&(et=!0):de<-Number.EPSILON?X<-Number.EPSILON&&(et=!0):Math.sign(q)===Math.sign(ge)&&(et=!0),et?(j=-q,J=de,le=Math.sqrt(W)):(j=de,J=q,le=Math.sqrt(W/2))}return new oe(j/le,J/le)}let z=[];for(let O=0,G=$.length,V=G-1,j=O+1;O<G;O++,V++,j++)V===G&&(V=0),j===G&&(j=0),z[O]=Z($[O],$[V],$[j]);let ie=[],ue,be=z.concat();for(let O=0,G=K;O<G;O++){let V=U[O];ue=[];for(let j=0,J=V.length,le=J-1,de=j+1;j<J;j++,le++,de++)le===J&&(le=0),de===J&&(de=0),ue[j]=Z(V[j],V[le],V[de]);ie.push(ue),be=be.concat(ue)}let We;if(m===0)We=jt.triangulateShape($,U);else{let O=[],G=[];for(let V=0;V<m;V++){let j=V/m,J=f*Math.cos(j*Math.PI/2),le=p*Math.sin(j*Math.PI/2)+x;for(let de=0,q=$.length;de<q;de++){let X=ne($[de],z[de],le);C(X.x,X.y,-J),j===0&&O.push(X)}for(let de=0,q=K;de<q;de++){let X=U[de];ue=ie[de];let ge=[];for(let W=0,nt=X.length;W<nt;W++){let et=ne(X[W],ue[W],le);C(et.x,et.y,-J),j===0&&ge.push(et)}j===0&&G.push(ge)}}We=jt.triangulateShape(O,G)}let ce=We.length,Me=p+x;for(let O=0;O<B;O++){let G=u?ne(E[O],be[O],Me):E[O];y?(_.copy(w.normals[0]).multiplyScalar(G.x),S.copy(w.binormals[0]).multiplyScalar(G.y),b.copy(M[0]).add(_).add(S),C(b.x,b.y,b.z)):C(G.x,G.y,0)}for(let O=1;O<=h;O++)for(let G=0;G<B;G++){let V=u?ne(E[G],be[G],Me):E[G];y?(_.copy(w.normals[O]).multiplyScalar(V.x),S.copy(w.binormals[O]).multiplyScalar(V.y),b.copy(M[O]).add(_).add(S),C(b.x,b.y,b.z)):C(V.x,V.y,d/h*O)}for(let O=m-1;O>=0;O--){let G=O/m,V=f*Math.cos(G*Math.PI/2),j=p*Math.sin(G*Math.PI/2)+x;for(let J=0,le=$.length;J<le;J++){let de=ne($[J],z[J],j);C(de.x,de.y,d+V)}for(let J=0,le=U.length;J<le;J++){let de=U[J];ue=ie[J];for(let q=0,X=de.length;q<X;q++){let ge=ne(de[q],ue[q],j);y?C(ge.x,ge.y+M[h-1].y,M[h-1].x+V):C(ge.x,ge.y,d+V)}}}Pe(),Fe();function Pe(){let O=s.length/3;if(u){let G=0,V=B*G;for(let j=0;j<ce;j++){let J=We[j];L(J[2]+V,J[1]+V,J[0]+V)}G=h+m*2,V=B*G;for(let j=0;j<ce;j++){let J=We[j];L(J[0]+V,J[1]+V,J[2]+V)}}else{for(let G=0;G<ce;G++){let V=We[G];L(V[2],V[1],V[0])}for(let G=0;G<ce;G++){let V=We[G];L(V[0]+B*h,V[1]+B*h,V[2]+B*h)}}n.addGroup(O,s.length/3-O,0)}function Fe(){let O=s.length/3,G=0;P($,G),G+=$.length;for(let V=0,j=U.length;V<j;V++){let J=U[V];P(J,G),G+=J.length}n.addGroup(O,s.length/3-O,1)}function P(O,G){let V=O.length;for(;--V>=0;){let j=V,J=V-1;J<0&&(J=O.length-1);for(let le=0,de=h+m*2;le<de;le++){let q=B*le,X=B*(le+1),ge=G+j+q,W=G+J+q,nt=G+J+X,et=G+j+X;F(ge,W,nt,et)}}}function C(O,G,V){l.push(O),l.push(G),l.push(V)}function L(O,G,V){ae(O),ae(G),ae(V);let j=s.length/3,J=v.generateTopUV(n,s,j-3,j-2,j-1);se(J[0]),se(J[1]),se(J[2])}function F(O,G,V,j){ae(O),ae(G),ae(j),ae(G),ae(V),ae(j);let J=s.length/3,le=v.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);se(le[0]),se(le[1]),se(le[3]),se(le[1]),se(le[2]),se(le[3])}function ae(O){s.push(l[O*3+0]),s.push(l[O*3+1]),s.push(l[O*3+2])}function se(O){r.push(O.x),r.push(O.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return A0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rl[s.type]().fromJSON(s)),new i(n,e.options)}},T0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,o),new oe(a,l),new oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new oe(o,1-l),new oe(c,1-d),new oe(u,1-p),new oe(x,1-g)]:[new oe(a,1-l),new oe(h,1-d),new oe(f,1-p),new oe(m,1-g)]}};function A0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $t=class i extends tl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rn=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-o;for(let M=0;M<c;M++){let y=M*d-r;p.push(y,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let M=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),S=v+1+c*g;f.push(M,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Es=class i extends ht{constructor(e=new en([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,p=u.holes;jt.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];jt.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=jt.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],M=v[0]+d,y=v[1]+d,w=v[2]+d;n.push(M,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return E0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function E0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var yo=class i extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new D,f=new D,p=new D;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,M=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vo=class i extends ht{constructor(e=new po(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new oe,h=new D,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ze(d,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(f,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),g()}function m(M){h=e.getPointAt(M/t,h);let y=o.normals[M],w=o.binormals[M];for(let S=0;S<=s;S++){let _=S/s*Math.PI*2,b=Math.sin(_),R=-Math.cos(_);l.x=R*y.x+b*w.x,l.y=R*y.y+b*w.y,l.z=R*y.z+b*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let w=(s+1)*(M-1)+(y-1),S=(s+1)*M+(y-1),_=(s+1)*M+y,b=(s+1)*(M-1)+y;p.push(w,S,b),p.push(S,_,b)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new rl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(vf(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(vf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Ns(i[t]);for(let s in n)e[s]=n[s]}return e}function vf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function R0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var vp={clone:Ns,merge:ln},C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=R0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},al=class extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends on{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ll=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function I0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Mf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function L0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ch:r=e,a=2*t-n;break;case hh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:o=e,l=2*n-t;break;case hh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+v*o[c+w]+M*o[l+w]+y*o[d+w];return r}},ul=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},dl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fl=class extends oi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let u=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*u+p*2,v=d[g],M=d[g+1],y=e*u+p*2,w=h[y],S=h[y+1],_=N0(n,t,v,w,s);r[p]=Mp(_,x,M,S,m)}return r}};function Mp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function D0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function N0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Mp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=D0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yi(t,this.TimeBufferType),this.values=Yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yi(e.times,Array),values:Yi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Kr(e.settings)&&(n.settings={inTangents:Yi(e.settings.inTangents,Array),outTangents:Yi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case vs:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break;case ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return vs;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Kr(this.settings)&&(bf(this.settings.inTangents,e),bf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Kr(this.settings)&&(Sf(this.settings.inTangents,e),Sf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_g(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=t[d+p];if(x!==t[u+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=vs;var Ri=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=ys;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Mo.prototype.ValueTypeName="color";var Ci=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Ci.prototype.ValueTypeName="number";var pl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Pi=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=ys;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Qi.prototype.ValueTypeName="vector";var bo=class{constructor(e="",t=-1,n=[],s=np){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Jn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(O0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=I0(l);l=Mf(l,1,h),c=Mf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ci(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function U0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Qi;case"color":return Mo;case"quaternion":return Pi;case"bool":case"boolean":return Ri;case"string":return Ii}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function O0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=U0(i.type);if(i.times===void 0){let n=[],s=[];L0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Kr(i.settings)&&(t.settings={inTangents:Yi(i.settings.inTangents,Float32Array),outTangents:Yi(i.settings.outTangents,Float32Array)}),t}var ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(wf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!wf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function wf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pr=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bp=new pr,Nn=class{constructor(e){this.manager=e!==void 0?e:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Nn.DEFAULT_MATERIAL_NAME="__DEFAULT";var vi={},mh=class extends Error{constructor(e,t){super(e),this.response=t}},es=class extends Nn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(vi[e]!==void 0){vi[e].push({onLoad:t,onProgress:n,onError:s});return}vi[e]=[],vi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=vi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,x=0,m=new ReadableStream({start(g){v();function v(){d.read().then(({done:M,value:y})=>{if(M)g.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let S=0,_=h.length;S<_;S++){let b=h[S];b.onProgress&&b.onProgress(w)}g.enqueue(y),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new mh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ni.add(`file:${e}`,c);let h=vi[e];delete vi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=vi[e];if(h===void 0)throw this.manager.itemError(e),c;delete vi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ks=new WeakMap,ml=class extends Nn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ni.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Ks.get(o);d===void 0&&(d=[],Ks.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=tr("img");function l(){h(),t&&t(this);let d=Ks.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Ks.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),ni.remove(`image:${e}`);let u=Ks.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Ks.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ni.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var So=class extends Nn{constructor(e){super(e)}load(e,t,n,s){let r=new Wt,o=new ml(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Rs=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wo=class extends Rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sh=new Qe,Tf=new D,Af=new D,mr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tf),Af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Af),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===er||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fa=new D,Ba=new zt,ti=new D,To=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Ba,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ba,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fa,Ba,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ba,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new D,Ef=new oe,Rf=new oe,Ot=class extends To{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,Rf),t.subVectors(Rf,Ef)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gh=class extends mr{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ms*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ao=class extends Rs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xh=class extends mr{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0}},Eo=class extends Rs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yn=class extends To{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_h=class extends mr{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new _h}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Li=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var rh=new WeakMap,Ro=class extends Nn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ni.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{rh.has(o)===!0?(s&&s(rh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),rh.set(l,c),ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var js=-90,Js=1,gr=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(js,Js,e,t);s.layers=this.layers,this.add(s);let r=new Ot(js,Js,e,t);r.layers=this.layers,this.add(r);let o=new Ot(js,Js,e,t);o.layers=this.layers,this.add(o);let a=new Ot(js,Js,e,t);a.layers=this.layers,this.add(a);let l=new Ot(js,Js,e,t);l.layers=this.layers,this.add(l);let c=new Ot(js,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gl=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",F0=new RegExp("["+eu+"]","g"),tu="[^"+eu+"]",B0="[^"+eu.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",tu),z0=/(WCOD+)?/.source.replace("WCOD",B0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),V0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),H0=new RegExp("^"+k0+z0+G0+V0+"$"),W0=["material","materials","bones","map"],ka=["__proto__","constructor","prototype"],yh=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(e){let t=H0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(ka.includes(n)||ka.includes(t.objectIndex)||ka.includes(s)||ka.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=yh;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HS=new Float32Array(1);var Cf=new Qe,Di=class{constructor(e,t,n=0,s=1/0){this.ray=new si(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cf),this}intersectObject(e,t=!0,n=[]){return vh(e,this,n,t),n.sort(Pf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)vh(e[s],this,n,t);return n.sort(Pf),n}};function Pf(i,e){return i.distance-e.distance}function vh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)vh(r[o],e,t,!0)}}var xr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var au=class au{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};au.prototype.isMatrix2=!0;var Mh=au,If=new oe,_r=class{constructor(e=new oe(1/0,1/0),t=new oe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=If.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,If).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Zn=class{constructor(){this.type="ShapePath",this.color=new He,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new vn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,o){return this.currentPath.bezierCurveTo(e,t,n,s,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let p=c[u],x=c[f];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new oe);if(e(h,l))return h;let d=h.y,u=[],f=l.length;for(let p=0;p<f;p++){let x=l[p],m=l[(p+1)%f];if(x.y>d!=m.y>d){let g=x.x+(d-x.y)*(m.x-x.x)/(m.y-x.y);u.push(g)}}return u.length>1&&(u.sort((p,x)=>p-x),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ve('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=jt.area(c);if(h===0)continue;let d=new _r;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new en;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new vn;h.curves=l.subPath.curves,c.holes.push(h)}return o}},Co=class extends Xn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function nu(i,e,t,n){let s=X0(n);switch(t){case Gh:return i*e;case bl:return i*e/s.components*s.byteLength;case Sl:return i*e/s.components*s.byteLength;case ss:return i*e*2/s.components*s.byteLength;case wl:return i*e*2/s.components*s.byteLength;case Vh:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case Tl:return i*e*4/s.components*s.byteLength;case Do:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:case Cl:return Math.max(i,16)*Math.max(e,8)/4;case Al:case Rl:return Math.max(i,8)*Math.max(e,8)/2;case Pl:case Il:case Dl:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Fo:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jl:case Jl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ql:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bo:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X0(i){switch(i){case bn:case Fh:return{byteLength:1,components:1};case br:case Bh:case jn:return{byteLength:2,components:1};case vl:case Ml:return{byteLength:2,components:4};case Kn:case yl:case an:return{byteLength:4,components:1};case kh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Y0(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,j0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ex=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ox=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ax=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,lx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_x=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,kx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Xx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,qx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,i_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,d_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,g_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,__=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,S_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,I_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,L_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,D_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,U_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,F_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,V_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ey=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ty=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ny=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,oy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ay=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,py=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,my=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_y=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,My=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,by=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ty=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ay=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:Z0,alphahash_pars_fragment:K0,alphamap_fragment:j0,alphamap_pars_fragment:J0,alphatest_fragment:$0,alphatest_pars_fragment:Q0,aomap_fragment:ex,aomap_pars_fragment:tx,batching_pars_vertex:nx,batching_vertex:ix,begin_vertex:sx,beginnormal_vertex:rx,bsdfs:ox,iridescence_fragment:ax,bumpmap_pars_fragment:lx,clipping_planes_fragment:cx,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:ux,clipping_planes_vertex:dx,color_fragment:fx,color_pars_fragment:px,color_pars_vertex:mx,color_vertex:gx,common:xx,defaultnormal_vertex:_x,displacementmap_pars_vertex:yx,displacementmap_vertex:vx,emissivemap_fragment:Mx,emissivemap_pars_fragment:bx,colorspace_fragment:Sx,colorspace_pars_fragment:wx,envmap_fragment:Tx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Ex,envmap_pars_vertex:Rx,envmap_physical_pars_fragment:kx,envmap_vertex:Cx,fog_vertex:Px,fog_pars_vertex:Ix,fog_fragment:Lx,fog_pars_fragment:Dx,gradientmap_pars_fragment:Nx,lightmap_pars_fragment:Ux,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Fx,lights_pars_begin:Bx,lights_toon_fragment:zx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Vx,lights_phong_pars_fragment:Hx,lights_physical_fragment:Wx,lights_physical_pars_fragment:Xx,lights_fragment_begin:qx,lights_fragment_maps:Yx,lights_fragment_end:Zx,lightprobes_pars_fragment:Kx,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:$x,logdepthbuf_vertex:Qx,map_fragment:e_,map_pars_fragment:t_,map_particle_fragment:n_,map_particle_pars_fragment:i_,metalnessmap_fragment:s_,metalnessmap_pars_fragment:r_,morphinstance_vertex:o_,morphcolor_vertex:a_,morphnormal_vertex:l_,morphtarget_pars_vertex:c_,morphtarget_vertex:h_,normal_fragment_begin:u_,normal_fragment_maps:d_,normal_pars_fragment:f_,normal_pars_vertex:p_,normal_vertex:m_,normalmap_pars_fragment:g_,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:__,clearcoat_pars_fragment:y_,iridescence_pars_fragment:v_,opaque_fragment:M_,packing:b_,premultiplied_alpha_fragment:S_,project_vertex:w_,dithering_fragment:T_,dithering_pars_fragment:A_,roughnessmap_fragment:E_,roughnessmap_pars_fragment:R_,shadowmap_pars_fragment:C_,shadowmap_pars_vertex:P_,shadowmap_vertex:I_,shadowmask_pars_fragment:L_,skinbase_vertex:D_,skinning_pars_vertex:N_,skinning_vertex:U_,skinnormal_vertex:O_,specularmap_fragment:F_,specularmap_pars_fragment:B_,tonemapping_fragment:k_,tonemapping_pars_fragment:z_,transmission_fragment:G_,transmission_pars_fragment:V_,uv_pars_fragment:H_,uv_pars_vertex:W_,uv_vertex:X_,worldpos_vertex:q_,background_vert:Y_,background_frag:Z_,backgroundCube_vert:K_,backgroundCube_frag:j_,cube_vert:J_,cube_frag:$_,depth_vert:Q_,depth_frag:ey,distance_vert:ty,distance_frag:ny,equirect_vert:iy,equirect_frag:sy,linedashed_vert:ry,linedashed_frag:oy,meshbasic_vert:ay,meshbasic_frag:ly,meshlambert_vert:cy,meshlambert_frag:hy,meshmatcap_vert:uy,meshmatcap_frag:dy,meshnormal_vert:fy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:xy,meshphysical_frag:_y,meshtoon_vert:yy,meshtoon_frag:vy,points_vert:My,points_frag:by,shadow_vert:Sy,shadow_frag:wy,sprite_vert:Ty,sprite_frag:Ay},Ho=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new yn(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Is});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===Un&&(t.minFilter=Lt),new gr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},oc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gr(1,10,null),this._boxMesh=new ft(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ni||e.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ac(i,e,t){return new Ho(i,{minFilter:Un,generateMipmaps:e,type:jn,colorSpace:dn,depthBuffer:t})}function Ar(i,e,t){return new ri({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:pn,blending:Is,depthTest:!1,depthWrite:!1})}function Sp(i){return Ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wp(i){return Ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ey=256,Tp=256,Ry=512,hu=class{constructor(e){this._cubeMapGenerator=new oc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(zo(6/r),16),Ey),a=Math.min(2*o,Tp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ac(o,!1,!1),n.texture.minFilter=Lt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cy());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ni||e.mapping===is?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(zo(s),Tp),Ry);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Cy(){return Ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ne={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ui={basic:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:ln([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:ln([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new He(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:ln([Ne.points,Ne.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:ln([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:ln([Ne.common,Ne.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:ln([Ne.sprite,Ne.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:ln([Ne.common,Ne.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:ln([Ne.lights,Ne.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};ui.physical={uniforms:ln([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var sc={r:0,b:0,g:0},Py=new Qe,Xp=new Xe;Xp.set(-1,0,0,0,1,0,0,0,1);function Iy(i,e,t,n,s,r){let o=new He(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Ni||_===is||_===Po||_===Io)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=e.get(S)}return S}function m(w){let S=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let b=w.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new hu(i)),_.renderTarget=p.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(w){let S=!1,_=x(w);_===null?M(o,a):_&&_.isColor&&(M(_,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new ft(new yn(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Ns(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Py.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xp),c.material.toneMapped=ot.getTransfer(_.colorSpace)!==vt,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ft(new Rn(2,2),new ri({name:"BackgroundMaterial",uniforms:Ns(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,S){w.getRGB(sc,Qh(i)),t.buffers.color.setClear(sc.r,sc.g,sc.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:g,addToRenderList:v,dispose:y}}function Ly(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(U,H,N,K,$){let ne=!1,B=d(U,K,N,H);r!==B&&(r=B,c(r.object)),ne=f(U,K,N,$),ne&&p(U,K,N,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,y(U,H,N,K),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,H,N,K){let $=K.wireframe===!0,ne=n[H.id];ne===void 0&&(ne={},n[H.id]=ne);let B=U.isInstancedMesh===!0?U.id:0,Z=ne[B];Z===void 0&&(Z={},ne[B]=Z);let z=Z[N.id];z===void 0&&(z={},Z[N.id]=z);let ie=z[$];return ie===void 0&&(ie=u(l()),z[$]=ie),ie}function u(U){let H=[],N=[],K=[];for(let $=0;$<t;$++)H[$]=0,N[$]=0,K[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:N,attributeDivisors:K,object:U,attributes:{},index:null}}function f(U,H,N,K){let $=r.attributes,ne=H.attributes,B=0,Z=N.getAttributes();for(let z in Z)if(Z[z].location>=0){let ue=$[z],be=ne[z];if(be===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(be=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(be=U.instanceColor)),ue===void 0||ue.attribute!==be||be&&ue.data!==be.data)return!0;B++}return r.attributesNum!==B||r.index!==K}function p(U,H,N,K){let $={},ne=H.attributes,B=0,Z=N.getAttributes();for(let z in Z)if(Z[z].location>=0){let ue=ne[z];ue===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(ue=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(ue=U.instanceColor));let be={};be.attribute=ue,ue&&ue.data&&(be.data=ue.data),$[z]=be,B++}r.attributes=$,r.attributesNum=B,r.index=K}function x(){let U=r.newAttributes;for(let H=0,N=U.length;H<N;H++)U[H]=0}function m(U){g(U,0)}function g(U,H){let N=r.newAttributes,K=r.enabledAttributes,$=r.attributeDivisors;N[U]=1,K[U]===0&&(i.enableVertexAttribArray(U),K[U]=1),$[U]!==H&&(i.vertexAttribDivisor(U,H),$[U]=H)}function v(){let U=r.newAttributes,H=r.enabledAttributes;for(let N=0,K=H.length;N<K;N++)H[N]!==U[N]&&(i.disableVertexAttribArray(N),H[N]=0)}function M(U,H,N,K,$,ne,B){B===!0?i.vertexAttribIPointer(U,H,N,$,ne):i.vertexAttribPointer(U,H,N,K,$,ne)}function y(U,H,N,K){x();let $=K.attributes,ne=N.getAttributes(),B=H.defaultAttributeValues;for(let Z in ne){let z=ne[Z];if(z.location>=0){let ie=$[Z];if(ie===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(ie=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(ie=U.instanceColor)),ie!==void 0){let ue=ie.normalized,be=ie.itemSize,We=e.get(ie);if(We===void 0)continue;let ce=We.buffer,Me=We.type,Pe=We.bytesPerElement,Fe=Me===i.INT||Me===i.UNSIGNED_INT||ie.gpuType===yl;if(ie.isInterleavedBufferAttribute){let P=ie.data,C=P.isInterleavedBuffer===!0?P.stride:P.itemSize,L=ie.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let F=0;F<z.locationSize;F++)g(z.location+F,P.meshPerAttribute);U.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let F=0;F<z.locationSize;F++)m(z.location+F);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let F=0;F<z.locationSize;F++)M(z.location+F,be/z.locationSize,Me,ue,C*Pe,(L+be/z.locationSize*F)*Pe,Fe)}else{if(ie.isInstancedBufferAttribute){for(let P=0;P<z.locationSize;P++)g(z.location+P,ie.meshPerAttribute);U.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let P=0;P<z.locationSize;P++)m(z.location+P);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let P=0;P<z.locationSize;P++)M(z.location+P,be/z.locationSize,Me,ue,be*Pe,be/z.locationSize*P*Pe,Fe)}}else if(B!==void 0){let ue=B[Z];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(z.location,ue);break;case 3:i.vertexAttrib3fv(z.location,ue);break;case 4:i.vertexAttrib4fv(z.location,ue);break;default:i.vertexAttrib1fv(z.location,ue)}}}}v()}function w(){R();for(let U in n){let H=n[U];for(let N in H){let K=H[N];for(let $ in K){let ne=K[$];for(let B in ne)h(ne[B].object),delete ne[B];delete K[$]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let H=n[U.id];for(let N in H){let K=H[N];for(let $ in K){let ne=K[$];for(let B in ne)h(ne[B].object),delete ne[B];delete K[$]}}delete n[U.id]}function _(U){for(let H in n){let N=n[H];for(let K in N){let $=N[K];if($[U.id]===void 0)continue;let ne=$[U.id];for(let B in ne)h(ne[B].object),delete ne[B];delete $[U.id]}}}function b(U){for(let H in n){let N=n[H],K=U.isInstancedMesh===!0?U.id:0,$=N[K];if($!==void 0){for(let ne in $){let B=$[ne];for(let Z in B)h(B[Z].object),delete B[Z];delete $[ne]}delete N[K],Object.keys(N).length===0&&delete n[H]}}}function R(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Dy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ny(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==On&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==bn&&_!==an&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:S}}function Uy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new un,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(p,u,M,f);for(let w=0;w!==M;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==x;++M,y+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Ap=256,Oy=3,Fy=20,qp=256,Yp=16,By=3,ky=new D,zy=new He,lc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ky}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(zy));let m=new gr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ap,zo(e))}_fromTexture(e,t){e.mapping===Ni||e.mapping===is?this._setSize(e.image.length===0?Ap:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ac(e,!1,!1),n=Math.log2(e)-Oy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ac(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gy(),this._integrationMaterial=Vy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Yp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-By)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(qp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Gy(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Vy(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Hy(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Wy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Po||f===Io)if(e.has(u)){let p=e.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Ho(p.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Po||f===Io,x=f===Ni||f===is;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new lc(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new lc(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Po?u.mapping=Ni:f===Io&&(u.mapping=is),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Xy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&In("WebGLRenderer: "+n+" extension not supported."),s}}}function qy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,M=m.count>=65535?ar:or,y=new M(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,R=0;b<v;b+=3){let E=_[b+0],U=_[b+1],H=_[b+2];w[R++]=E,w[R++]=U,w[R++]=U,w[R++]=H,w[R++]=H,w[R++]=E}}else{g=m.version;for(let _=0,b=0;_<v;_+=3){let R=_+0,E=_+1,U=_+2;w[b++]=R,w[b++]=E,w[b++]=E,w[b++]=U,w[b++]=U,w[b++]=R}}y.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,y)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Yy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ky(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*d),_=new no(S,y,w,d);_.type=an,_.needsUpdate=!0;let b=M*4;for(let E=0;E<d;E++){let U=m[E],H=g[E],N=v[E],K=y*w*4*E;for(let $=0;$<U.count;$++){let ne=$*b;f===!0&&(s.fromBufferAttribute(U,$),S[K+ne+0]=s.x,S[K+ne+1]=s.y,S[K+ne+2]=s.z,S[K+ne+3]=0),p===!0&&(s.fromBufferAttribute(H,$),S[K+ne+4]=s.x,S[K+ne+5]=s.y,S[K+ne+6]=s.z,S[K+ne+7]=0),x===!0&&(s.fromBufferAttribute(N,$),S[K+ne+8]=s.x,S[K+ne+9]=s.y,S[K+ne+10]=s.z,S[K+ne+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new oe(y,w)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function jy(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Jy={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function $y(i,e,t,n,s,r){let o=new An(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ht;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let d=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ft(h,d),f=new Yn(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],y=!1,w=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<M.length;b++){let R=M[b];R.setSize&&R.setSize(S,_)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let _=o.width,b=o.height;M.length>0&&a===null&&(a=new An(_,b,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new An(_,b,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&M.some(E=>E.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ei(_,b),r===!0&&(c.format=ci,c.type=Ds)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let E=0;E<M.length;E++){let U=M[E];U.setSize&&U.setSize(_,b),R&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===li&&M.length===0)return!1;if(v=_,_!==null){let b=_.width,R=_.height;(o.width!==b||o.height!==R)&&this.setSize(b,R)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=li,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let _=performance.now(),b=(_-w)/1e3;w=_;let R=o,E=a;for(let U=0;U<M.length;U++){let H=M[U];H.enabled!==!1&&(H.render(S,E,R,b),H.needsSwap!==!1&&(R=E,E=E===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,d.defines={},ot.getTransfer(p)===vt&&(d.defines.SRGB_TRANSFER="");let U=Jy[x];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(v),S.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Zp=new Wt,Kp=new Ei(1,1),jp=new ao(1),Jp=new no,$p=new Ja,Qp=new oo,Ep=[],Rp=[],Cp=new Float32Array(16),Pp=new Float32Array(9),Ip=new Float32Array(4);function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ep[s];if(r===void 0&&(r=new Float32Array(s),Ep[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hc(i,e){let t=Rp[e];t===void 0&&(t=new Int32Array(e),Rp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Ip.set(n),i.uniformMatrix2fv(this.addr,!1,Ip),qt(t,n)}}function sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Pp.set(n),i.uniformMatrix3fv(this.addr,!1,Pp),qt(t,n)}}function rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Cp.set(n),i.uniformMatrix4fv(this.addr,!1,Cp),qt(t,n)}}function ov(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function uc(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uc(Kp):r=Zp,t.setTexture2D(e||r,s)}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$p,s)}function gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uc(jp):r=Qp,t.setTextureCube(e||r,s)}function xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jp,s)}function _v(i){switch(i){case 5126:return Qy;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return hv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return xv}}function yv(i,e){i.uniform1fv(this.addr,e)}function vv(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function Mv(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function bv(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function Sv(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wv(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tv(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Av(i,e){i.uniform1iv(this.addr,e)}function Ev(i,e){i.uniform2iv(this.addr,e)}function Rv(i,e){i.uniform3iv(this.addr,e)}function Cv(i,e){i.uniform4iv(this.addr,e)}function Pv(i,e){i.uniform1uiv(this.addr,e)}function Iv(i,e){i.uniform2uiv(this.addr,e)}function Lv(i,e){i.uniform3uiv(this.addr,e)}function Dv(i,e){i.uniform4uiv(this.addr,e)}function Nv(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=uc(Kp):o=Zp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Uv(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||$p,r[o])}function Ov(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=uc(jp):o=Qp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Fv(i,e,t){let n=this.cache,s=e.length,r=hc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Jp,r[o])}function Bv(i){switch(i){case 5126:return yv;case 35664:return vv;case 35665:return Mv;case 35666:return bv;case 35674:return Sv;case 35675:return wv;case 35676:return Tv;case 5124:case 35670:return Av;case 35667:case 35671:return Ev;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Fv}}var uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_v(t.type)}},du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bv(t.type)}},fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},lu=/(\w+)(\])?(\[|\.)?/g;function Lp(i,e){i.seq.push(e),i.map[e.id]=e}function kv(i,e,t){let n=i.name,s=n.length;for(lu.lastIndex=0;;){let r=lu.exec(n),o=lu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lp(t,c===void 0?new uu(a,i,e):new du(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new fu(a),Lp(t,d)),t=d}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);kv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Dp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zv=37297,Gv=0;function Vv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Np=new Xe;function Hv(i){ot._getMatrix(Np,ot.workingColorSpace,i);let e=`mat3( ${Np.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case eo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Up(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Vv(i.getShaderSource(e),a)}else return r}function Wv(i,e){let t=Hv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xv={[Ch]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[Lh]:"ACESFilmic",[Nh]:"AgX",[Uh]:"Neutral",[Dh]:"Custom"};function qv(i,e){let t=Xv[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new D;function Yv(){ot.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function Kv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vo(i){return i!==""}function Op(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(Jv,$v)}function $v(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pu(t)}var Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bp(i){return i.replace(Qv,eM)}function eM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var tM={[Ps]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function nM(i){return tM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iM={[is]:"ENVMAP_MODE_REFRACTION"};function sM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":iM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rM={[Rh]:"ENVMAP_BLENDING_MULTIPLY",[Qf]:"ENVMAP_BLENDING_MIX",[ep]:"ENVMAP_BLENDING_ADD"};function oM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rM[i.combine]||"ENVMAP_BLENDING_NONE"}function aM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=nM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sM(t),d=oM(t),u=Zv(t),f=Kv(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Vo).join(`
`),m.length>0&&(m+=`
`)):(x=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),m=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?rt.tonemapping_pars_fragment:"",t.toneMapping!==li?qv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Wv("linearToOutputTexel",t.outputColorSpace),Yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),o=pu(o),o=Op(o,t),o=Fp(o,t),a=pu(a),a=Op(a,t),a=Fp(a,t),o=Bp(o),a=Bp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,M=g+m+a,y=Dp(s,s.VERTEX_SHADER,v),w=Dp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(E){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",H=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(w)||"",K=U.trim(),$=H.trim(),ne=N.trim(),B=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let z=Up(s,y,"vertex"),ie=Up(s,w,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+K+`
`+z+`
`+ie)}else K!==""?Ve("WebGLProgram: Program Info Log:",K):($===""||ne==="")&&(Z=!1);Z&&(E.diagnostics={runnable:B,programLog:K,vertexShader:{log:$,prefix:x},fragmentShader:{log:ne,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new Tr(s,p),b=jv(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,zv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var lM=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=lM++,this.code=e,this.usedTimes=0}};function cM(i){return i===ss||i===Fo||i===Bo}function hM(i,e,t,n,s,r){let o=new sr,a=new mu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,R,E,U,H){let N=E.fog,K=U.geometry,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,ne=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||$,ne),Z=u[_.type],z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&Ve("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let ie=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ue=ie!==void 0?ie.length:0,be=0;K.morphAttributes.position!==void 0&&(be=1),K.morphAttributes.normal!==void 0&&(be=2),K.morphAttributes.color!==void 0&&(be=3);let We,ce,Me,Pe;if(Z){let De=ui[Z];We=De.vertexShader,ce=De.fragmentShader}else{We=_.vertexShader,ce=_.fragmentShader;let De=a.getVertexShaderStage(_),st=a.getFragmentShaderStage(_);a.update(_,De,st),Me=De.id,Pe=st.id}let Fe=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),C=U.isInstancedMesh===!0,L=U.isBatchedMesh===!0,F=!!_.map,ae=!!_.matcap,se=!!B,O=se&&B.isPMREMTexture===!0,G=!!_.aoMap,V=!!_.lightMap,j=!!_.bumpMap&&_.wireframe===!1,J=!!_.normalMap,le=!!_.displacementMap,de=!!_.emissiveMap,q=!!_.metalnessMap,X=!!_.roughnessMap,ge=_.anisotropy>0,W=_.clearcoat>0,nt=_.diffuseRoughness>0,et=_.dispersion>0,lt=_.retroreflectivity>0,_e=_.iridescence>0,xt=_.sheen>0,qe=_.transmission>0,je=ge&&!!_.anisotropyMap,I=W&&!!_.clearcoatMap,T=W&&!!_.clearcoatNormalMap,Q=W&&!!_.clearcoatRoughnessMap,xe=nt&&!!_.diffuseRoughnessMap,me=_e&&!!_.iridescenceMap,we=_e&&!!_.iridescenceThicknessMap,Te=xt&&!!_.sheenColorMap,fe=xt&&!!_.sheenRoughnessMap,pe=!!_.specularMap,Ae=!!_.specularColorMap,Oe=!!_.specularIntensityMap,k=qe&&!!_.transmissionMap,he=qe&&!!_.thicknessMap,ye=!!_.gradientMap,Se=!!_.alphaMap,Ce=_.alphaTest>0,Le=!!_.alphaHash,Je=!!_.extensions,ve=li;_.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ve=i.toneMapping);let it=O?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ge={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:We,fragmentShader:ce,defines:_.defines,customVertexShaderID:Me,customFragmentShaderID:Pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:L,batchingColor:L&&U._colorsTexture!==null,instancing:C,instancingColor:C&&U.instanceColor!==null,instancingMorph:C&&U.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:F,matcap:ae,envMap:se,envMapMode:se&&B.mapping,envMapPMREM:O,envMapMaxLod:O?it.length-1:null,envMapSize:O?it[0].width:null,aoMap:G,lightMap:V,bumpMap:j,normalMap:J,displacementMap:le,emissiveMap:de,normalMapObjectSpace:J&&_.normalMapType===sp,normalMapTangentSpace:J&&_.normalMapType===nc,packedNormalMap:J&&_.normalMapType===nc&&cM(_.normalMap.format),metalnessMap:q,roughnessMap:X,anisotropy:ge,anisotropyMap:je,clearcoat:W,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:nt,diffuseRoughnessMap:xe,dispersion:et,retroreflection:lt,iridescence:_e,iridescenceMap:me,iridescenceThicknessMap:we,sheen:xt,sheenColorMap:Te,sheenRoughnessMap:fe,specularMap:pe,specularColorMap:Ae,specularIntensityMap:Oe,transmission:qe,transmissionMap:k,thicknessMap:he,gradientMap:ye,opaque:_.transparent===!1&&_.blending===vr&&_.alphaToCoverage===!1,alphaMap:Se,alphaTest:Ce,alphaHash:Le,combine:_.combine,mapUv:F&&f(_.map.channel),aoMapUv:G&&f(_.aoMap.channel),lightMapUv:V&&f(_.lightMap.channel),bumpMapUv:j&&f(_.bumpMap.channel),normalMapUv:J&&f(_.normalMap.channel),displacementMapUv:le&&f(_.displacementMap.channel),emissiveMapUv:de&&f(_.emissiveMap.channel),metalnessMapUv:q&&f(_.metalnessMap.channel),roughnessMapUv:X&&f(_.roughnessMap.channel),anisotropyMapUv:je&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:me&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:fe&&f(_.sheenRoughnessMap.channel),specularMapUv:pe&&f(_.specularMap.channel),specularColorMapUv:Ae&&f(_.specularColorMap.channel),specularIntensityMapUv:Oe&&f(_.specularIntensityMap.channel),transmissionMapUv:k&&f(_.transmissionMap.channel),thicknessMapUv:he&&f(_.thicknessMap.channel),alphaMapUv:Se&&f(_.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(J||ge),vertexNormals:!!K.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!K.attributes.uv&&(F||Se),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||K.attributes.normal===void 0&&J===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:P,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:be,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:F&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:de&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ft,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&_.extensions.multiDraw===!0||L)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let b=u[_.type],R;if(b){let E=ui[b];R=vp.clone(E.uniforms)}else R=_.uniforms;return R}function M(_,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new aM(i,b,_,s),c.push(R),h.set(b,R)),R}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function uM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,g){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function l(u,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=a(u,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(u,f,p,x,m,g){let v=a(u,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||dM),n.length>1&&n.sort(f||zp),s.length>1&&s.sort(f||zp)}function d(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function fM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Gp,i.set(n,[o])):s>=r.length?(o=new Gp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function pM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new He};break;case"SpotLight":t={position:new D,direction:new D,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function mM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var gM=0;function xM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _M(i){let e=new pM,t=mM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Qe,o=new Qe;function a(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,v=0,M=0,y=0,w=0,S=0,_=0,b=0,R=0;c.sort(xM);for(let U=0,H=c.length;U<H;U++){let N=c[U],K=N.color,$=N.intensity,ne=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ss?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=K.r*$,d+=K.g*$,u+=K.b*$;else if(N.isSunLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,ie=t.get(N);ie.shadowIntensity=z.intensity,ie.shadowBias=z.bias,ie.shadowNormalBias=z.normalBias,ie.shadowRadius=z.radius,ie.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=ie,n.sunShadowMap[p]=B;let ue=z.getViewportCount();for(let be=0;be<ue;be++)n.sunShadowMatrix[x+be]=z.getMatrix(be),n.sunShadowCascade[x+be]=z._cascadeData[be];x+=ue,p++}n.sun[f]=Z,f++}else if(N.isDirectionalLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,ie=t.get(N);ie.shadowIntensity=z.intensity,ie.shadowBias=z.bias,ie.shadowNormalBias=z.normalBias,ie.shadowRadius=z.radius,ie.shadowMapSize=z.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=N.shadow.matrix,w++}n.directional[m]=Z,m++}else if(N.isSpotLight){let Z=e.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(K).multiplyScalar($),Z.distance=ne,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,n.spot[v]=Z;let z=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,z.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[v]=z.matrix,N.castShadow){let ie=t.get(N);ie.shadowIntensity=z.intensity,ie.shadowBias=z.bias,ie.shadowNormalBias=z.normalBias,ie.shadowRadius=z.radius,ie.shadowMapSize=z.mapSize,n.spotShadow[v]=ie,n.spotShadowMap[v]=B,_++}v++}else if(N.isRectAreaLight){let Z=e.get(N);Z.color.copy(K).multiplyScalar($),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=Z,M++}else if(N.isPointLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let z=N.shadow,ie=t.get(N);ie.shadowIntensity=z.intensity,ie.shadowBias=z.bias,ie.shadowNormalBias=z.normalBias,ie.shadowRadius=z.radius,ie.shadowMapSize=z.mapSize,ie.shadowCameraNear=z.camera.near,ie.shadowCameraFar=z.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=N.shadow.matrix,S++}n.point[g]=Z,g++}else if(N.isHemisphereLight){let Z=e.get(N);Z.skyColor.copy(N.color).multiplyScalar($),Z.groundColor.copy(N.groundColor).multiplyScalar($),n.hemi[y]=Z,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==p||E.numDirectionalShadows!==w||E.numPointShadows!==S||E.numSpotShadows!==_||E.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,E.sunLength=f,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=p,E.numDirectionalShadows=w,E.numPointShadows=S,E.numSpotShadows=_,E.numSpotMaps=b,n.version=gM++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Vp(i){let e=new _M(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Vp(i),e.set(s,[a])):r>=o.length?(a=new Vp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var vM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],SM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Hp=new Qe,Go=new D,cu=new D;function wM(i,e,t){let n=new ji,s=new oe,r=new oe,o=new mt,a=new ll,l=new cl,c={},h=t.maxTextureSize,d={[ai]:pn,[pn]:ai,[Ft]:Ft},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:vM,fragmentShader:MM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ht;p.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let g=this.type;this.render=function(S,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Nf&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Is),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=g!==this.type;N&&_.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach($=>$.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,$=S.length;K<$;K++){let ne=S[K],B=ne.shadow;if(B===void 0){Ve("WebGLShadowMap:",ne,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Z=B.getFrameExtents();s.multiply(Z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,B.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===yr){if(ne.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new An(s.x,s.y,{format:ss,type:jn,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),B.map.texture.name=ne.name+".shadowMap",B.map.depthTexture=new Ei(s.x,s.y,an),B.map.depthTexture.name=ne.name+".shadowMapDepth",B.map.depthTexture.format=ii,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=At,B.map.depthTexture.magFilter=At}else ne.isPointLight?(B.map=new Ho(s.x),B.map.depthTexture=new ao(s.x,Kn)):(B.map=new An(s.x,s.y),B.map.depthTexture=new Ei(s.x,s.y,Kn)),B.map.depthTexture.name=ne.name+".shadowMap",B.map.depthTexture.format=ii,this.type===Ps?(B.map.depthTexture.compareFunction=z?Xh:Wh,B.map.depthTexture.minFilter=Lt,B.map.depthTexture.magFilter=Lt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=At,B.map.depthTexture.magFilter=At);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let ie=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();ne.isPointLight!==!0&&B.updateMatrices(ne,b);let ue=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let be=0;be<ie;be++){let We=B.getCamera(be);if(ne.isPointLight){let ce=B.camera,Me=B.matrix,Pe=ne.distance||ce.far;Pe!==ce.far&&(ce.far=Pe,ce.updateProjectionMatrix()),Go.setFromMatrixPosition(ne.matrixWorld),ce.position.copy(Go),cu.copy(ce.position),cu.add(bM[be]),ce.up.copy(SM[be]),ce.lookAt(cu),ce.updateMatrixWorld(),Me.makeTranslation(-Go.x,-Go.y,-Go.z),Hp.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Hp,ce.coordinateSystem,ce.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,be),i.clear();else{be===0&&(i.setRenderTarget(B.map),i.clear());let ce=B.getViewport(be);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),H.viewport(o)}n=B.getFrustum(be),y(_,b,We,ne,ue,this.type)}B.isPointLightShadow!==!0&&this.type===yr&&v(B,b),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,E,U)};function v(S,_){let b=e.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new An(s.x,s.y,{format:ss,type:jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,b,f,x,null)}function M(S,_,b,R){let E=null,U=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)E=U;else if(E=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=E.uuid,N=_.uuid,K=c[H];K===void 0&&(K={},c[H]=K);let $=K[N];$===void 0&&($=E.clone(),K[N]=$,_.addEventListener("dispose",w)),E=$}if(E.visible=_.visible,E.wireframe=_.wireframe,R===yr?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let H=i.properties.get(E);H.light=b}return E}function y(S,_,b,R,E,U){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===yr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let K=e.update(S),$=S.material;if(Array.isArray($)){let ne=K.groups;for(let B=0,Z=ne.length;B<Z;B++){let z=ne[B],ie=$[z.materialIndex];if(ie&&ie.visible){let ue=M(S,ie,R,U);S.onBeforeShadow(i,S,_,b,K,ue,z),i.renderBufferDirect(b,null,K,ue,S,z),S.onAfterShadow(i,S,_,b,K,ue,z)}}}else if($.visible){let ne=M(S,$,R,U);S.onBeforeShadow(i,S,_,b,K,ne,null),i.renderBufferDirect(b,null,K,ne,S,null),S.onAfterShadow(i,S,_,b,K,ne,null)}}let N=S.children;for(let K=0,$=N.length;K<$;K++)y(N[K],_,b,R,E,U)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let R=c[b],E=S.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function TM(i,e){function t(){let k=!1,he=new mt,ye=null,Se=new mt(0,0,0,0);return{setMask:function(Ce){ye!==Ce&&!k&&(i.colorMask(Ce,Ce,Ce,Ce),ye=Ce)},setLocked:function(Ce){k=Ce},setClear:function(Ce,Le,Je,ve,it){it===!0&&(Ce*=ve,Le*=ve,Je*=ve),he.set(Ce,Le,Je,ve),Se.equals(he)===!1&&(i.clearColor(Ce,Le,Je,ve),Se.copy(he))},reset:function(){k=!1,ye=null,Se.set(-1,0,0,0)}}}function n(){let k=!1,he=!1,ye=null,Se=null,Ce=null;return{setReversed:function(Le){if(he!==Le){let Je=e.get("EXT_clip_control");Le?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),he=Le;let ve=Ce;Ce=null,this.setClear(ve)}},getReversed:function(){return he},setTest:function(Le){Le?P(i.DEPTH_TEST):C(i.DEPTH_TEST)},setMask:function(Le){ye!==Le&&!k&&(i.depthMask(Le),ye=Le)},setFunc:function(Le){if(he&&(Le=pp[Le]),Se!==Le){switch(Le){case Va:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Le}},setLocked:function(Le){k=Le},setClear:function(Le){Ce!==Le&&(Ce=Le,he&&(Le=1-Le),i.clearDepth(Le))},reset:function(){k=!1,ye=null,Se=null,Ce=null,he=!1}}}function s(){let k=!1,he=null,ye=null,Se=null,Ce=null,Le=null,Je=null,ve=null,it=null;return{setTest:function(Ge){k||(Ge?P(i.STENCIL_TEST):C(i.STENCIL_TEST))},setMask:function(Ge){he!==Ge&&!k&&(i.stencilMask(Ge),he=Ge)},setFunc:function(Ge,De,st){(ye!==Ge||Se!==De||Ce!==st)&&(i.stencilFunc(Ge,De,st),ye=Ge,Se=De,Ce=st)},setOp:function(Ge,De,st){(Le!==Ge||Je!==De||ve!==st)&&(i.stencilOp(Ge,De,st),Le=Ge,Je=De,ve=st)},setLocked:function(Ge){k=Ge},setClear:function(Ge){it!==Ge&&(i.clearStencil(Ge),it=Ge)},reset:function(){k=!1,he=null,ye=null,Se=null,Ce=null,Le=null,Je=null,ve=null,it=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,w=null,S=null,_=null,b=new He(0,0,0),R=0,E=!1,U=null,H=null,N=null,K=null,$=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=Z>=1):z.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=Z>=2);let ie=null,ue={},be=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),ce=new mt().fromArray(be),Me=new mt().fromArray(We);function Pe(k,he,ye,Se){let Ce=new Uint8Array(4),Le=i.createTexture();i.bindTexture(k,Le),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<ye;Je++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(he+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Le}let Fe={};Fe[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc(Qs),J(!1),le(bh),P(i.CULL_FACE),V(Is);function P(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function C(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function L(k,he){return k===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===he&&u[i.READ_FRAMEBUFFER]===he?!1:(i.bindFramebuffer(i.FRAMEBUFFER,he),u[i.DRAW_FRAMEBUFFER]=he,u[i.READ_FRAMEBUFFER]=he,!0):u[k]===he?!1:(i.bindFramebuffer(k,he),u[k]=he,!0)}function F(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),u[k]||null}function ae(k,he){let ye=p,Se=!1;if(k){ye=f.get(he),ye===void 0&&(ye=[],f.set(he,ye));let Ce=k.textures;if(ye.length!==Ce.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,Je=Ce.length;Le<Je;Le++)ye[Le]=i.COLOR_ATTACHMENT0+Le;ye.length=Ce.length,Se=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ye)}function se(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let O={[Ls]:i.FUNC_ADD,[Of]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};O[Bf]=i.MIN,O[kf]=i.MAX;let G={[zf]:i.ZERO,[Gf]:i.ONE,[Vf]:i.SRC_COLOR,[Ah]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[qf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Hf]:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,[Yf]:i.ONE_MINUS_DST_COLOR,[Xf]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[jf]:i.ONE_MINUS_CONSTANT_COLOR,[Jf]:i.CONSTANT_ALPHA,[$f]:i.ONE_MINUS_CONSTANT_ALPHA};function V(k,he,ye,Se,Ce,Le,Je,ve,it,Ge){if(k===Is){m===!0&&(C(i.BLEND),m=!1);return}if(m===!1&&(P(i.BLEND),m=!0),k!==Uf){if(k!==g||Ge!==E){if((v!==Ls||w!==Ls)&&(i.blendEquation(i.FUNC_ADD),v=Ls,w=Ls),Ge)switch(k){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",k);break}else switch(k){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",k);break}M=null,y=null,S=null,_=null,b.set(0,0,0),R=0,g=k,E=Ge}return}Ce=Ce||he,Le=Le||ye,Je=Je||Se,(he!==v||Ce!==w)&&(i.blendEquationSeparate(O[he],O[Ce]),v=he,w=Ce),(ye!==M||Se!==y||Le!==S||Je!==_)&&(i.blendFuncSeparate(G[ye],G[Se],G[Le],G[Je]),M=ye,y=Se,S=Le,_=Je),(ve.equals(b)===!1||it!==R)&&(i.blendColor(ve.r,ve.g,ve.b,it),b.copy(ve),R=it),g=k,E=!1}function j(k,he){k.side===Ft?C(i.CULL_FACE):P(i.CULL_FACE);let ye=k.side===pn;he&&(ye=!ye),J(ye),k.blending===vr&&k.transparent===!1?V(Is):V(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Se=k.stencilWrite;a.setTest(Se),Se&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),q(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):C(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(k){U!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),U=k)}function le(k){k!==Lf?(P(i.CULL_FACE),k!==H&&(k===bh?i.cullFace(i.BACK):k===Df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):C(i.CULL_FACE),H=k}function de(k){k!==N&&(B&&i.lineWidth(k),N=k)}function q(k,he,ye){k?(P(i.POLYGON_OFFSET_FILL),(K!==he||$!==ye)&&(K=he,$=ye,o.getReversed()&&(he=-he,ye=-ye),i.polygonOffset(he,ye))):C(i.POLYGON_OFFSET_FILL)}function X(k){k?P(i.SCISSOR_TEST):C(i.SCISSOR_TEST)}function ge(k){k===void 0&&(k=i.TEXTURE0+ne-1),ie!==k&&(i.activeTexture(k),ie=k)}function W(k,he,ye){ye===void 0&&(ie===null?ye=i.TEXTURE0+ne-1:ye=ie);let Se=ue[ye];Se===void 0&&(Se={type:void 0,texture:void 0},ue[ye]=Se),(Se.type!==k||Se.texture!==he)&&(ie!==ye&&(i.activeTexture(ye),ie=ye),i.bindTexture(k,he||Fe[k]),Se.type=k,Se.texture=he)}function nt(){let k=ue[ie];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function _e(){try{i.texSubImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function xt(){try{i.texSubImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function I(){try{i.texStorage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function T(){try{i.texStorage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function Q(){try{i.texImage2D(...arguments)}catch(k){Ke("WebGLState:",k)}}function xe(){try{i.texImage3D(...arguments)}catch(k){Ke("WebGLState:",k)}}function me(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function we(k,he){d[k]!==he&&(i.pixelStorei(k,he),d[k]=he)}function Te(k){ce.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ce.copy(k))}function fe(k){Me.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Me.copy(k))}function pe(k,he){let ye=c.get(he);ye===void 0&&(ye=new WeakMap,c.set(he,ye));let Se=ye.get(k);Se===void 0&&(Se=i.getUniformBlockIndex(he,k.name),i.uniformBlockBinding(he,Se,Se),ye.set(k,Se))}function Ae(k,he,ye){let Ce=c.get(he).get(k);l[Ce]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,ye),l[Ce]=ye)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ie=null,ue={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,w=null,S=null,_=null,b=new He(0,0,0),R=0,E=!1,U=null,H=null,N=null,K=null,$=null,ce.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:C,bindFramebuffer:L,getBoundFramebuffer:F,drawBuffers:ae,useProgram:se,setBlending:V,setMaterial:j,setFlipSided:J,setCullFace:le,setLineWidth:de,setPolygonOffset:q,setScissorTest:X,activeTexture:ge,bindTexture:W,unbindTexture:nt,compressedTexImage2D:et,compressedTexImage3D:lt,texImage2D:Q,texImage3D:xe,pixelStorei:we,getParameter:me,updateUBOMapping:pe,uniformBlockBinding:Ae,texStorage2D:I,texStorage3D:T,texSubImage2D:_e,texSubImage3D:xt,compressedTexSubImage2D:qe,compressedTexSubImage3D:je,scissor:Te,viewport:fe,reset:Oe}}function AM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):tr("canvas")}function v(I,T,Q){let xe=1,me=je(I);if((me.width>Q||me.height>Q)&&(xe=Q/Math.max(me.width,me.height)),xe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let we=Math.floor(xe*me.width),Te=Math.floor(xe*me.height);u===void 0&&(u=g(we,Te));let fe=T?g(we,Te):u;return fe.width=we,fe.height=Te,fe.getContext("2d").drawImage(I,0,0,we,Te),Ve("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+we+"x"+Te+")."),fe}else return"data"in I&&Ve("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),I;return I}function M(I){return I.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,T,Q,xe,me,we=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Te;xe&&(Te=e.get("EXT_texture_norm16"),Te||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=T;if(T===i.RED&&(Q===i.FLOAT&&(fe=i.R32F),Q===i.HALF_FLOAT&&(fe=i.R16F),Q===i.UNSIGNED_BYTE&&(fe=i.R8),Q===i.UNSIGNED_SHORT&&Te&&(fe=Te.R16_EXT),Q===i.SHORT&&Te&&(fe=Te.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(fe=i.R8UI),Q===i.UNSIGNED_SHORT&&(fe=i.R16UI),Q===i.UNSIGNED_INT&&(fe=i.R32UI),Q===i.BYTE&&(fe=i.R8I),Q===i.SHORT&&(fe=i.R16I),Q===i.INT&&(fe=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(fe=i.RG32F),Q===i.HALF_FLOAT&&(fe=i.RG16F),Q===i.UNSIGNED_BYTE&&(fe=i.RG8),Q===i.UNSIGNED_SHORT&&Te&&(fe=Te.RG16_EXT),Q===i.SHORT&&Te&&(fe=Te.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(fe=i.RG8UI),Q===i.UNSIGNED_SHORT&&(fe=i.RG16UI),Q===i.UNSIGNED_INT&&(fe=i.RG32UI),Q===i.BYTE&&(fe=i.RG8I),Q===i.SHORT&&(fe=i.RG16I),Q===i.INT&&(fe=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),Q===i.UNSIGNED_INT&&(fe=i.RGB32UI),Q===i.BYTE&&(fe=i.RGB8I),Q===i.SHORT&&(fe=i.RGB16I),Q===i.INT&&(fe=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),Q===i.UNSIGNED_INT&&(fe=i.RGBA32UI),Q===i.BYTE&&(fe=i.RGBA8I),Q===i.SHORT&&(fe=i.RGBA16I),Q===i.INT&&(fe=i.RGBA32I)),T===i.RGB&&(Q===i.UNSIGNED_SHORT&&Te&&(fe=Te.RGB16_EXT),Q===i.SHORT&&Te&&(fe=Te.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(fe=i.R11F_G11F_B10F)),T===i.RGBA){let pe=we?eo:ot.getTransfer(me);Q===i.FLOAT&&(fe=i.RGBA32F),Q===i.HALF_FLOAT&&(fe=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(fe=pe===vt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Te&&(fe=Te.RGBA16_EXT),Q===i.SHORT&&Te&&(fe=Te.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function _(I,T){let Q;return I?T===null||T===Kn||T===Ds?Q=i.DEPTH24_STENCIL8:T===an?Q=i.DEPTH32F_STENCIL8:T===br&&(Q=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kn||T===Ds?Q=i.DEPTH_COMPONENT24:T===an?Q=i.DEPTH_COMPONENT32F:T===br&&(Q=i.DEPTH_COMPONENT16),Q}function b(I,T){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==At&&I.minFilter!==Lt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function R(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),x.register(I,T,T)}function E(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function U(I){N(I.target)}function H(I){K(I.target)}function N(I){I.removeEventListener("dispose",U),E(I),ne(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function K(I){I.removeEventListener("dispose",H),E(I),Z(I)}function $(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?K(T):N(T))}p.clear(),d.clear()}function ne(I){let T=n.get(I);if(T.__webglInit===void 0)return;let Q=I.source,xe=f.get(Q);if(xe){let me=xe[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&B(I),Object.keys(xe).length===0&&f.delete(Q)}n.remove(I)}function B(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let Q=I.source,xe=f.get(Q);delete xe[T.__cacheKey],o.memory.textures--}function Z(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=I.depthTexture;if(Q&&Q.renderTarget===I&&N(Q),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let we=0;we<T.__webglFramebuffer[me].length;we++)i.deleteFramebuffer(T.__webglFramebuffer[me][we]);else i.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)i.deleteFramebuffer(T.__webglFramebuffer[me]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let xe=I.textures;for(let me=0,we=xe.length;me<we;me++){let Te=n.get(xe[me]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(xe[me])}n.remove(I)}let z=0;function ie(){z=0}function ue(){return z}function be(I){z=I}function We(){let I=z;return I>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,I}function ce(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Me(I,T){let Q=n.get(I);if(I.isVideoTexture&&xt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Q.__version!==I.version){let xe=I.image;if(xe===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{V(Q,I,T);return}}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function Pe(I,T){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){V(Q,I,T);return}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function Fe(I,T){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){V(Q,I,T);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function P(I,T){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){j(Q,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let C={[Ln]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[Zi]:i.MIRRORED_REPEAT},L={[At]:i.NEAREST,[Mr]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},F={[op]:i.NEVER,[qh]:i.ALWAYS,[ap]:i.LESS,[Wh]:i.LEQUAL,[lp]:i.EQUAL,[Xh]:i.GEQUAL,[cp]:i.GREATER,[hp]:i.NOTEQUAL};function ae(I,T){let Q=T.magFilter,xe=T.minFilter;if(T.type===an&&T.format!==ii&&T.format!==ci&&e.has("OES_texture_float_linear")===!1&&((Q!==At||xe!==At&&xe!==Mr)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=At,xe=xe!==At&&xe!==Lt&&T.mipmaps.length>0?Mr:At),i.texParameteri(I,i.TEXTURE_WRAP_S,C[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,C[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,C[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,L[Q]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,L[xe]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,F[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===At||T.minFilter!==Lo&&T.minFilter!==Un||T.type===an&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function se(I,T){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",U),R(T));let xe=T.source,me=f.get(xe);me===void 0&&(me={},f.set(xe,me));let we=ce(T);if(we!==I.__cacheKey){me[we]===void 0&&(me[we]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),me[we].usedTimes++;let Te=me[I.__cacheKey];Te!==void 0&&(me[I.__cacheKey].usedTimes--,Te.usedTimes===0&&B(T)),I.__cacheKey=we,I.__webglTexture=me[we].texture}return Q}function O(I,T,Q){return Math.floor(Math.floor(I/Q)/T)}function G(I,T,Q,xe){let we=I.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Q,xe,T.data);else{we.sort((Oe,k)=>Oe.start-k.start);let Te=0;for(let Oe=1;Oe<we.length;Oe++){let k=we[Te],he=we[Oe],ye=k.start+k.count,Se=O(he.start,T.width,4),Ce=O(k.start,T.width,4);he.start<=ye+1&&Se===Ce&&O(he.start+he.count-1,T.width,4)===Se?k.count=Math.max(k.count,he.start+he.count-k.start):(++Te,we[Te]=he)}we.length=Te+1;let fe=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Oe=0,k=we.length;Oe<k;Oe++){let he=we[Oe],ye=Math.floor(he.start/4),Se=Math.ceil(he.count/4),Ce=ye%T.width,Le=Math.floor(ye/T.width),Je=Se,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Le,Je,ve,Q,xe,T.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,fe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function V(I,T,Q){let xe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xe=i.TEXTURE_3D);let me=se(I,T),we=T.source;t.bindTexture(xe,I.__webglTexture,i.TEXTURE0+Q);let Te=n.get(we);if(we.version!==Te.__version||me===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ve=ot.getPrimaries(ot.workingColorSpace),it=T.colorSpace===Ui?null:ot.getPrimaries(T.colorSpace),Ge=T.colorSpace===Ui||ve===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let pe=v(T.image,!1,s.maxTextureSize);pe=qe(T,pe);let Ae=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),k=S(T.internalFormat,Ae,Oe,T.normalized,T.colorSpace,T.isVideoTexture);ae(xe,T);let he,ye=T.mipmaps,Se=T.isVideoTexture!==!0,Ce=Te.__version===void 0||me===!0,Le=we.dataReady,Je=b(T,pe);if(T.isDepthTexture)k=_(T.format===ci,T.type),Ce&&(Se?t.texStorage2D(i.TEXTURE_2D,1,k,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,k,pe.width,pe.height,0,Ae,Oe,null));else if(T.isDataTexture)if(ye.length>0){Se&&Ce&&t.texStorage2D(i.TEXTURE_2D,Je,k,ye[0].width,ye[0].height);for(let ve=0,it=ye.length;ve<it;ve++)he=ye[ve],Se?Le&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,he.width,he.height,Ae,Oe,he.data):t.texImage2D(i.TEXTURE_2D,ve,k,he.width,he.height,0,Ae,Oe,he.data);T.generateMipmaps=!1}else Se?(Ce&&t.texStorage2D(i.TEXTURE_2D,Je,k,pe.width,pe.height),Le&&G(T,pe,Ae,Oe)):t.texImage2D(i.TEXTURE_2D,0,k,pe.width,pe.height,0,Ae,Oe,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,k,ye[0].width,ye[0].height,pe.depth);for(let ve=0,it=ye.length;ve<it;ve++)if(he=ye[ve],T.format!==On)if(Ae!==null)if(Se){if(Le)if(T.layerUpdates.size>0){let Ge=nu(he.width,he.height,T.format,T.type);for(let De of T.layerUpdates){let st=he.data.subarray(De*Ge/he.data.BYTES_PER_ELEMENT,(De+1)*Ge/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,De,he.width,he.height,1,Ae,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,he.width,he.height,pe.depth,Ae,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,k,he.width,he.height,pe.depth,0,he.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,he.width,he.height,pe.depth,Ae,Oe,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,k,he.width,he.height,pe.depth,0,Ae,Oe,he.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Se&&Ce&&t.texStorage2D(i.TEXTURE_2D,Je,k,ye[0].width,ye[0].height);for(let ve=0,it=ye.length;ve<it;ve++)he=ye[ve],T.format!==On?Ae!==null?Se?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,he.width,he.height,Ae,he.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,k,he.width,he.height,0,he.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Le&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,he.width,he.height,Ae,Oe,he.data):t.texImage2D(i.TEXTURE_2D,ve,k,he.width,he.height,0,Ae,Oe,he.data)}else if(T.isDataArrayTexture)if(Se){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,k,pe.width,pe.height,pe.depth),Le)if(T.layerUpdates.size>0){let ve=nu(pe.width,pe.height,T.format,T.type);for(let it of T.layerUpdates){let Ge=pe.data.subarray(it*ve/pe.data.BYTES_PER_ELEMENT,(it+1)*ve/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,pe.width,pe.height,1,Ae,Oe,Ge)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ae,Oe,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,pe.width,pe.height,pe.depth,0,Ae,Oe,pe.data);else if(T.isData3DTexture)Se?(Ce&&t.texStorage3D(i.TEXTURE_3D,Je,k,pe.width,pe.height,pe.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ae,Oe,pe.data)):t.texImage3D(i.TEXTURE_3D,0,k,pe.width,pe.height,pe.depth,0,Ae,Oe,pe.data);else if(T.isFramebufferTexture){if(Ce)if(Se)t.texStorage2D(i.TEXTURE_2D,Je,k,pe.width,pe.height);else{let ve=pe.width,it=pe.height;for(let Ge=0;Ge<Je;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,k,ve,it,0,Ae,Oe,null),ve>>=1,it>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ve=i.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),pe.hasAttribute("drawable")||pe.setAttribute("drawable",""),pe.parentNode!==ve){ve.appendChild(pe),d.add(T),ve.onpaint=st=>{let Bt=st.changedElements;for(let kn of d)Bt.includes(kn.image)&&(kn.needsUpdate=!0)},ve.requestPaint();return}let it;try{it=ve.getElementImageDefaultSize(pe)}catch(st){if(st.name!=="InvalidStateError")throw st;ve.requestPaint();return}let Ge=Math.ceil(it.width),De=Math.ceil(it.height);if(Ge===0||De===0)return;(Ce||I.__width!==Ge||I.__height!==De)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,De,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ge,I.__height=De),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,pe,{width:Ge,height:De}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Se&&Ce){let ve=je(ye[0]);t.texStorage2D(i.TEXTURE_2D,Je,k,ve.width,ve.height)}for(let ve=0,it=ye.length;ve<it;ve++)he=ye[ve],Se?Le&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Ae,Oe,he):t.texImage2D(i.TEXTURE_2D,ve,k,Ae,Oe,he);T.generateMipmaps=!1}else if(Se){if(Ce){let ve=je(pe);t.texStorage2D(i.TEXTURE_2D,Je,k,ve.width,ve.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Oe,pe)}else t.texImage2D(i.TEXTURE_2D,0,k,Ae,Oe,pe);M(T)&&T.mipmapsAutoUpdate===!0&&y(xe),Te.__version=we.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function j(I,T,Q){if(T.image.length!==6)return;let xe=se(I,T),me=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Q);let we=n.get(me);if(me.version!==we.__version||xe===!0){t.activeTexture(i.TEXTURE0+Q);let Te=ot.getPrimaries(ot.workingColorSpace),fe=T.colorSpace===Ui?null:ot.getPrimaries(T.colorSpace),pe=T.colorSpace===Ui||Te===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,Oe=T.image[0]&&T.image[0].isDataTexture,k=[];for(let De=0;De<6;De++)!Ae&&!Oe?k[De]=v(T.image[De],!0,s.maxCubemapSize):k[De]=Oe?T.image[De].image:T.image[De],k[De]=qe(T,k[De]);let he=k[0],ye=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),Ce=S(T.internalFormat,ye,Se,T.normalized,T.colorSpace),Le=T.isVideoTexture!==!0,Je=we.__version===void 0||xe===!0,ve=me.dataReady,it=b(T,he);ae(i.TEXTURE_CUBE_MAP,T);let Ge;if(T.isDepthTexture){if(Ce=_(T.format===ci,T.type),Je)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,he.width,he.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,he.width,he.height,0,ye,Se,null)}else if(Ae){Le&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Ce,he.width,he.height);for(let De=0;De<6;De++){Ge=k[De].mipmaps;for(let st=0;st<Ge.length;st++){let Bt=Ge[st];T.format!==On?ye!==null?Le?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,0,0,Bt.width,Bt.height,ye,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,Ce,Bt.width,Bt.height,0,Bt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,0,0,Bt.width,Bt.height,ye,Se,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,Ce,Bt.width,Bt.height,0,ye,Se,Bt.data)}}}else{if(Ge=T.mipmaps,Le&&Je){Ge.length>0&&it++;let De=je(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Ce,De.width,De.height)}for(let De=0;De<6;De++)if(Oe){Le?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,k[De].width,k[De].height,ye,Se,k[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,k[De].width,k[De].height,0,ye,Se,k[De].data);for(let st=0;st<Ge.length;st++){let kn=Ge[st].image[De].image;Le?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,0,0,kn.width,kn.height,ye,Se,kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,Ce,kn.width,kn.height,0,ye,Se,kn.data)}}else{Le?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ye,Se,k[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,ye,Se,k[De]);for(let st=0;st<Ge.length;st++){let Bt=Ge[st];Le?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,0,0,ye,Se,Bt.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,Ce,ye,Se,Bt.image[De])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),we.__version=me.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function J(I,T,Q,xe,me,we){let Te=r.convert(Q.format,Q.colorSpace),fe=r.convert(Q.type),pe=S(Q.internalFormat,Te,fe,Q.normalized,Q.colorSpace),Ae=n.get(T),Oe=n.get(Q);if(Oe.__renderTarget=T,!Ae.__hasExternalTextures){let k=Math.max(1,T.width>>we),he=Math.max(1,T.height>>we);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,we,pe,k,he,T.depth,0,Te,fe,null):t.texImage2D(me,we,pe,k,he,0,Te,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,me,Oe.__webglTexture,0,lt(T)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,me,Oe.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(I,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let xe=T.depthTexture,me=xe&&xe.isDepthTexture?xe.type:null,we=_(T.stencilBuffer,me),Te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(T),we,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(T),we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,I)}else{let xe=T.textures;for(let me=0;me<xe.length;me++){let we=xe[me],Te=r.convert(we.format,we.colorSpace),fe=r.convert(we.type),pe=S(we.internalFormat,Te,fe,we.normalized,we.colorSpace);_e(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(T),pe,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(I,T,Q){let xe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(T.depthTexture);me.__renderTarget=T;let we=xe?T.depthTexture.image[0]:T.depthTexture.image;(!me.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),xe?P(T.depthTexture,0):Me(T.depthTexture,0);let Te=me.__webglTexture,fe=lt(T),pe=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Ae=T.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ii)_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,pe,Te,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,pe,Te,0);else if(T.depthTexture.format===ci)_e(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,pe,Te,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,pe,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function q(I){let T=n.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let xe=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xe){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xe.removeEventListener("dispose",me)};xe.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=xe}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let xe=0;xe<6;xe++)de(T.__webglFramebuffer[xe],I,xe);else I.texture.mipmaps.length>0?de(T.__webglFramebuffer[0],I,0):de(T.__webglFramebuffer,I,0);else if(Q){T.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[xe]),T.__webglDepthbuffer[xe]===void 0)T.__webglDepthbuffer[xe]=i.createRenderbuffer(),le(T.__webglDepthbuffer[xe],I,!1);else{let me=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,we)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),le(T.__webglDepthbuffer,I,!1);else{let me=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function X(I,T,Q){let xe=n.get(I);T!==void 0&&J(xe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&q(I)}function ge(I){let T=I.texture,Q=n.get(I),xe=n.get(T);I.addEventListener("dispose",H),R(I);let me=I.textures,we=I.isWebGLCubeRenderTarget===!0,Te=me.length>1;if(Te||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=T.version,o.memory.textures++),we){Q.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(T.mipmaps.length>0){Q.__webglFramebuffer[fe]=[];for(let pe=0;pe<T.mipmaps.length;pe++)Q.__webglFramebuffer[fe][pe]=i.createFramebuffer()}else Q.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let fe=0;fe<T.mipmaps.length;fe++)Q.__webglFramebuffer[fe]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Te)for(let fe=0,pe=me.length;fe<pe;fe++){let Ae=n.get(me[fe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&_e(I)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let fe=0;fe<me.length;fe++){let pe=me[fe];Q.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[fe]);let Ae=r.convert(pe.format,pe.colorSpace),Oe=r.convert(pe.type),k=S(pe.internalFormat,Ae,Oe,pe.normalized,pe.colorSpace,I.isXRRenderTarget===!0),he=lt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,k,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,Q.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),le(Q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),ae(i.TEXTURE_CUBE_MAP,T);for(let fe=0;fe<6;fe++)if(T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)J(Q.__webglFramebuffer[fe][pe],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,pe);else J(Q.__webglFramebuffer[fe],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let fe=0,pe=me.length;fe<pe;fe++){let Ae=me[fe],Oe=n.get(Ae),k=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(k=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Oe.__webglTexture),ae(k,Ae),J(Q.__webglFramebuffer,I,Ae,i.COLOR_ATTACHMENT0+fe,k,0),M(Ae)&&y(k)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(fe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,xe.__webglTexture),ae(fe,T),T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)J(Q.__webglFramebuffer[pe],I,T,i.COLOR_ATTACHMENT0,fe,pe);else J(Q.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,fe,0);M(T)?y(fe):T.mipmaps.length>0&&i.texParameteri(fe,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&q(I)}function W(I){let T=I.textures;for(let Q=0,xe=T.length;Q<xe;Q++){let me=T[Q];if(M(me)&&me.mipmapsAutoUpdate===!0){let we=w(I),Te=n.get(me).__webglTexture;t.bindTexture(we,Te),y(we),t.unbindTexture()}}}let nt=[];function et(I){if(I.samples>0){if(_e(I)===!1){let T=I.textures,Q=I.width,xe=I.height,me=i.COLOR_BUFFER_BIT,we=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(I),fe=T.length>1;if(fe)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);let Oe=n.get(T[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,Q,xe,0,0,Q,xe,me,i.NEAREST),l===!0&&(nt.length=0,nt.push(i.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&nt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Ae]);let Oe=n.get(T[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function lt(I){return Math.min(s.maxSamples,I.samples)}function _e(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xt(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function qe(I,T){let Q=I.colorSpace,xe=I.format,me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==dn&&Q!==Ui&&(ot.getTransfer(Q)===vt?(xe!==On||me!==bn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",Q)),T}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=ie,this.getTextureUnits=ue,this.setTextureUnits=be,this.setTexture2D=Me,this.setTexture2DArray=Pe,this.setTexture3D=Fe,this.setTextureCube=P,this.rebindTextures=X,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=J,this.useMultisampledRTT=_e,this.dispose=$}function EM(i,e){function t(n,s=Ui){let r,o=ot.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===Gh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===On)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===Do||n===No||n===Uo||n===Oo)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Fo||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fo)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===Fl||n===Bl||n===kl||n===zl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===Jl||n===$l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===ec||n===Bo||n===tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var RM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ri({vertexShader:RM,fragmentShader:CM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends Xn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new xu,g={},v=t.getContextAttributes(),M=null,y=null,w=[],S=[],_=new oe,b=null,R=null,E=new Ot;E.viewport=new mt;let U=new Ot;U.viewport=new mt;let H=[E,U],N=new gl,K=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Me=w[ce];return Me===void 0&&(Me=new rr,w[ce]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(ce){let Me=w[ce];return Me===void 0&&(Me=new rr,w[ce]=Me),Me.getGripSpace()},this.getHand=function(ce){let Me=w[ce];return Me===void 0&&(Me=new rr,w[ce]=Me),Me.getHandSpace()};function ne(ce){let Me=S.indexOf(ce.inputSource);if(Me===-1)return;let Pe=w[Me];Pe!==void 0&&(Pe.update(ce.inputSource,ce.frame,c||o),Pe.dispatchEvent({type:ce.type,data:ce.inputSource}))}function B(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Z);for(let ce=0;ce<w.length;ce++){let Me=S[ce];Me!==null&&(S[ce]=null,w[ce].disconnect(Me))}K=null,$=null,m.reset();for(let ce in g)delete g[ce];if(e.setRenderTarget(M),f=null,u=null,d=null,s=null,y=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),R!==null){let ce=R.camera;ce.fov=R.fov,ce.zoom=R.zoom,ce.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){a=ce,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Fe=null,P=null;v.depth&&(P=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=v.stencil?ci:ii,Fe=v.stencil?Ds:Kn);let C={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(C),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new An(u.textureWidth,u.textureHeight,{format:On,type:bn,depthTexture:new Ei(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new An(f.framebufferWidth,f.framebufferHeight,{format:On,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(ce){for(let Me=0;Me<ce.removed.length;Me++){let Pe=ce.removed[Me],Fe=S.indexOf(Pe);Fe>=0&&(S[Fe]=null,w[Fe].disconnect(Pe))}for(let Me=0;Me<ce.added.length;Me++){let Pe=ce.added[Me],Fe=S.indexOf(Pe);if(Fe===-1){for(let C=0;C<w.length;C++)if(C>=S.length){S.push(Pe),Fe=C;break}else if(S[C]===null){S[C]=Pe,Fe=C;break}if(Fe===-1)break}let P=w[Fe];P&&P.connect(Pe)}}function z(ce,Me){Me===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Me.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let Me=ce.near,Pe=ce.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),N.near=U.near=E.near=Me,N.far=U.far=E.far=Pe,(K!==N.near||$!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),K=N.near,$=N.far),N.layers.mask=ce.layers.mask|6,E.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let Fe=ce.parent,P=N.cameras;z(N,Fe);for(let C=0;C<P.length;C++)z(P[C],Fe);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&ce.isPerspectiveCamera&&(R={camera:ce,fov:ce.fov,zoom:ce.zoom}),ie(ce,N,Fe)};function ie(ce,Me,Pe){Pe===null?ce.matrix.copy(Me.matrixWorld):(ce.matrix.copy(Pe.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Me.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Me.projectionMatrix),ce.projectionMatrixInverse.copy(Me.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Ms*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ce){l=ce,u!==null&&(u.fixedFoveation=ce),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ce)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(ce){return g[ce]};let ue=null;function be(ce,Me){if(h=Me.getViewerPose(c||o),p=Me,h!==null){let Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Fe=!1;Pe.length!==N.cameras.length&&(N.cameras.length=0,Fe=!0);for(let F=0;F<Pe.length;F++){let ae=Pe[F],se=null;if(f!==null)se=f.getViewport(ae);else{let G=d.getViewSubImage(u,ae);se=G.viewport,F===0&&(e.setRenderTargetTextures(y,G.colorTexture,G.depthStencilTexture),e.setRenderTarget(y))}let O=H[F];O===void 0&&(O=new Ot,O.layers.enable(F),O.viewport=new mt,H[F]=O),O.matrix.fromArray(ae.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(ae.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(se.x,se.y,se.width,se.height),F===0&&(N.matrix.copy(O.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Fe===!0&&N.cameras.push(O)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let F=d.getDepthInformation(Pe[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(P&&P.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let F=0;F<Pe.length;F++){let ae=Pe[F].camera;if(ae){let se=g[ae];se||(se=new lo,g[ae]=se);let O=d.getCameraImage(ae);se.sourceTexture=O}}}}for(let Pe=0;Pe<w.length;Pe++){let Fe=S[Pe],P=w[Pe];Fe!==null&&P!==void 0&&P.update(Fe,Me,c||o)}ue&&ue(ce,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),p=null}let We=new Wp;We.setAnimationLoop(be),this.setAnimationLoop=function(ce){ue=ce},this.dispose=function(){}}},PM=new Qe,em=new Xe;em.set(-1,0,0,0,1,0,0,0,1);function IM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Qh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(PM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(em),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function LM(i,e,t,n){let s={},r={};function o(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,M){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=i.createBuffer(),y=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,_=y.length;S<_;S++){let b=y[S];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)h(b[R],S,R,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,w){if(u(v,M,y,w)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){let E=_[R],U=x(E,!0);d(E,v.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,w){let S=v.value,_=M+"_"+y;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let b=w[_],R=!1;for(let E=0;E<S.length;E++)f(S[E],b,E)===!0&&(R=!0);return R}return f(S,w,_)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let w=M[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,w=16;for(let _=0,b=M.length;_<b;_++){let R=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,U=R.length;E<U;E++){let H=R[E],N=Array.isArray(H.value)?H.value:[H.value],K=Array.isArray(M[_])||Array.isArray(H.value),$=y;for(let B=0,Z=N.length;B<Z;B++){let z=N[B],ie=x(z,K),ue=y%w,be=ue%ie.boundary,We=ue+be;y+=be,We!==0&&w-We<ie.storage&&(y+=w-We),B===0&&($=y),y+=ie.storage}let ne=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new ne((y-$)/Float32Array.BYTES_PER_ELEMENT),H.__offset=$}}let S=y%w;return S>0&&(y+=w-S),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var DM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function NM(){return hi===null&&(hi=new Ki(DM,16,16,ss,jn),hi.name="DFG_LUT",hi.minFilter=Lt,hi.magFilter=Lt,hi.wrapS=gn,hi.wrapT=gn,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var cc=class{constructor(e={}){let{canvas:t=up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Tl,wl,Sl]),g=new Set([bn,Kn,br,Ds,vl,Ml]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,_=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,U=!1,H=null,N=null,K=null,$=null;this._outputColorSpace=Rt;let ne=0,B=0,Z=null,z=-1,ie=null,ue=new mt,be=new mt,We=null,ce=new He(0),Me=0,Pe=t.width,Fe=t.height,P=1,C=null,L=null,F=new mt(0,0,Pe,Fe),ae=new mt(0,0,Pe,Fe),se=!1,O=new ji,G=new $a,V=!1,j=!1,J=new Qe,le=new D,de=new mt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},X=!1;function ge(){return Z===null?P:1}let W=n;function nt(A,Y){return t.getContext(A,Y)}let et,lt,_e,xt,qe,je,I,T,Q,xe,me,we,Te,fe,pe,Ae,Oe,k,he,ye,Se,Ce,Le;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",De,!1),W===null){let Y="webgl2";if(W=nt(Y,A),W===null)throw nt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(A){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Ke("WebGLRenderer: "+A.message),A}function Je(){et=new Xy(W),et.init(),Se=new EM(W,et),lt=new Ny(W,et,e,Se),_e=new TM(W,et),lt.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),N=W.createFramebuffer(),K=W.createFramebuffer(),$=W.createFramebuffer(),xt=new Zy(W),qe=new uM,je=new AM(W,et,_e,qe,lt,Se,xt),I=new Wy(E),T=new Y0(W),Ce=new Ly(W,T),Q=new qy(W,T,xt,Ce),xe=new jy(W,Q,T,Ce,xt),k=new Ky(W,lt,je),pe=new Uy(qe),me=new hM(E,I,et,lt,Ce,pe),we=new IM(E,qe),Te=new fM,fe=new yM(et),Oe=new Iy(E,I,_e,xe,p,l),Ae=new wM(E,xe,lt),Le=new LM(W,xt,lt,_e),he=new Dy(W,et,xt),ye=new Yy(W,et,xt),xt.programs=me.programs,E.capabilities=lt,E.extensions=et,E.properties=qe,E.renderLists=Te,E.shadowMap=Ae,E.state=_e,E.info=xt}x!==bn&&(R=new $y(x,t.width,t.height,a,s,r));let ve=new _u(E,W);this.xr=ve,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(A){A===void 0||A===P||(P=A,this.setSize(Pe,Fe,!1))},this.getSize=function(A){return A.set(Pe,Fe)},this.setSize=function(A,Y,re=!0){if(ve.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=A,Fe=Y,t.width=Math.floor(A*P),t.height=Math.floor(Y*P),re===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(Pe*P,Fe*P).floor()},this.setDrawingBufferSize=function(A,Y,re){Pe=A,Fe=Y,P=re,t.width=Math.floor(A*re),t.height=Math.floor(Y*re),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,Y)},this.setEffects=function(A){if(x===bn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Y=0;Y<A.length;Y++)if(A[Y].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ue)},this.getViewport=function(A){return A.copy(F)},this.setViewport=function(A,Y,re,ee){A.isVector4?F.set(A.x,A.y,A.z,A.w):F.set(A,Y,re,ee),_e.viewport(ue.copy(F).multiplyScalar(ge()).round())},this.getScissor=function(A){return A.copy(ae)},this.setScissor=function(A,Y,re,ee){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,Y,re,ee),_e.scissor(be.copy(ae).multiplyScalar(ge()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(A){_e.setScissorTest(se=A)},this.setOpaqueSort=function(A){C=A},this.setTransparentSort=function(A){L=A},this.getClearColor=function(A){return A.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,re=!0){let ee=0;if(A){let te=!1;if(Z!==null){let Ee=Z.texture.format;te=m.has(Ee)}if(te){let Ee=Z.texture.type,Be=g.has(Ee),Re=Oe.getClearColor(),Ue=Oe.getClearAlpha(),Ye=Re.r,$e=Re.g,ut=Re.b;Be?(v[0]=Ye,v[1]=$e,v[2]=ut,v[3]=Ue,W.clearBufferuiv(W.COLOR,0,v)):(M[0]=Ye,M[1]=$e,M[2]=ut,M[3]=Ue,W.clearBufferiv(W.COLOR,0,M))}else ee|=W.COLOR_BUFFER_BIT}Y&&(ee|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ee|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&W.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),H=A},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",De,!1),R!==null&&R.dispose(),Oe.dispose(),Te.dispose(),fe.dispose(),je.dispose(),qe.dispose(),I.dispose(),xe.dispose(),Q.dispose(),Ce.dispose(),Le.dispose(),me.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Md),ve.removeEventListener("sessionend",bd),hs.stop()};function it(A){A.preventDefault(),to("WebGLRenderer: Context Lost."),U=!0}function Ge(){to("WebGLRenderer: Context Restored."),U=!1;let A=xt.autoReset,Y=Ae.enabled,re=Ae.autoUpdate,ee=Ae.needsUpdate,te=Ae.type;Je(),xt.autoReset=A,Ae.enabled=Y,Ae.autoUpdate=re,Ae.needsUpdate=ee,Ae.type=te}function De(A){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){let Y=A.target;Y.removeEventListener("dispose",st),Bt(Y)}function Bt(A){kn(A),qe.remove(A)}function kn(A){let Y=qe.get(A).programs;Y!==void 0&&(Y.forEach(function(re){me.releaseProgram(re)}),(A.isShaderMaterial||A.isNodeMaterial)&&me.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,re,ee,te,Ee){Y===null&&(Y=q);let Be=te.isMesh&&te.matrixWorld.determinantAffine()<0,Re=ag(A,Y,re,ee,te);_e.setMaterial(ee,Be);let Ue=re.index,Ye=1;if(ee.wireframe===!0){if(Ue=Q.getWireframeAttribute(re),Ue===void 0)return;Ye=2}let $e=re.drawRange,ut=re.attributes.position,ze=$e.start*Ye,ct=($e.start+$e.count)*Ye;Ee!==null&&(ze=Math.max(ze,Ee.start*Ye),ct=Math.min(ct,(Ee.start+Ee.count)*Ye)),Ue!==null?(ze=Math.max(ze,0),ct=Math.min(ct,Ue.count)):ut!=null&&(ze=Math.max(ze,0),ct=Math.min(ct,ut.count));let Ut=ct-ze;if(Ut<0||Ut===1/0)return;Ce.setup(te,ee,Re,re,Ue);let Tt,Mt=he;if(Ue!==null&&(Tt=T.get(Ue),Mt=ye,Mt.setIndex(Tt)),te.isMesh)ee.wireframe===!0?(_e.setLineWidth(ee.wireframeLinewidth*ge()),Mt.setMode(W.LINES)):Mt.setMode(W.TRIANGLES);else if(te.isLine){let tn=ee.linewidth;tn===void 0&&(tn=1),_e.setLineWidth(tn*ge()),te.isLineSegments?Mt.setMode(W.LINES):te.isLineLoop?Mt.setMode(W.LINE_LOOP):Mt.setMode(W.LINE_STRIP)}else te.isPoints?Mt.setMode(W.POINTS):te.isSprite&&Mt.setMode(W.TRIANGLES);if(te.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Mt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let tn=te._multiDrawStarts,ke=te._multiDrawCounts,cn=te._multiDrawCount,_t=Ue?T.get(Ue).bytesPerElement:1,us=qe.get(ee).currentProgram.getUniforms();for(let nn=0;nn<cn;nn++)us.setValue(W,"_gl_DrawID",nn),Mt.render(tn[nn]/_t,ke[nn])}else if(te.isInstancedMesh)Mt.renderInstances(ze,Ut,te.count);else if(re.isInstancedBufferGeometry){let tn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,ke=Math.min(re.instanceCount,tn);Mt.renderInstances(ze,Ut,ke)}else Mt.render(ze,Ut)};function vd(A,Y,re,ee){H!==null&&A.isNodeMaterial&&H.setObject(ee,A),V===!0&&pe.setState(A,re,!1),A.transparent===!0&&A.side===Ft&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,Fr(A,Y,ee),A.side=ai,A.needsUpdate=!0,Fr(A,Y,ee),A.side=Ft):Fr(A,Y,ee)}this.compile=function(A,Y,re=null){re===null&&(re=A),H!==null&&H.renderStart(A,Y,re),S=fe.get(re),S.init(Y),b.push(S),re.traverseVisible(function(te){te.isLight&&te.layers.test(Y.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),A!==re&&A.traverseVisible(function(te){te.isLight&&te.layers.test(Y.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),j=this.localClippingEnabled,V=pe.init(this.clippingPlanes,j),V===!0&&pe.setGlobalState(this.clippingPlanes,Y),H!==null&&Ae.render(S.state.shadowsArray,re,Y);let ee=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ee=te.material;if(Ee)if(Array.isArray(Ee))for(let Be=0;Be<Ee.length;Be++){let Re=Ee[Be];vd(Re,re,Y,te),ee.add(Re)}else vd(Ee,re,Y,te),ee.add(Ee)}),S=b.pop(),H!==null&&H.renderEnd(),ee},this.compileAsync=function(A,Y,re=null){let ee=this.compile(A,Y,re);return new Promise(te=>{function Ee(){if(ee.forEach(function(Be){let Ue=qe.get(Be).currentProgram;(Ue===void 0||Ue.isReady())&&ee.delete(Be)}),ee.size===0){te(A);return}setTimeout(Ee,10)}et.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ec=null;function rg(A){Ec&&Ec(A)}function Md(){hs.stop()}function bd(){hs.start()}let hs=new Wp;hs.setAnimationLoop(rg),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(A){Ec=A,ve.setAnimationLoop(A),A===null?hs.stop():hs.start()},ve.addEventListener("sessionstart",Md),ve.addEventListener("sessionend",bd),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(A,Y);let re=ve.enabled===!0&&ve.isPresenting===!0,ee=R!==null&&(Z===null||re)&&R.begin(E,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(Y),Y=ve.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,Y,Z),S=fe.get(A,b.length),S.init(Y),S.state.textureUnits=je.getTextureUnits(),b.push(S),J.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?G.setFromArrayCamera(Y):O.setFromProjectionMatrix(J,Pn,Y.reversedDepth),j=this.localClippingEnabled,V=pe.init(this.clippingPlanes,j),w=Te.get(A,_.length),w.init(),_.push(w),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let Be=E.xr.getDepthSensingMesh();Be!==null&&Rc(Be,Y,-1/0,E.sortObjects)}Rc(A,Y,0,E.sortObjects),w.finish(),H!==null&&H.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(C,L),X=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,X&&Oe.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),V===!0&&pe.beginShadows();let te=S.state.shadowsArray;if(Ae.render(te,A,Y),V===!0&&pe.endShadows(),(ee&&R.hasRenderPass())===!1){let Be=w.opaque,Re=w.transmissive;if(S.setupLights(),Y.isArrayCamera){let Ue=Y.cameras;if(Re.length>0)for(let Ye=0,$e=Ue.length;Ye<$e;Ye++){let ut=Ue[Ye];wd(Be,Re,A,ut)}X&&Oe.render(A);for(let Ye=0,$e=Ue.length;Ye<$e;Ye++){let ut=Ue[Ye];Sd(w,A,ut,ut.viewport)}}else Re.length>0&&wd(Be,Re,A,Y),X&&Oe.render(A),Sd(w,A,Y)}Z!==null&&B===0&&(je.updateMultisampleRenderTarget(Z),je.updateRenderTargetMipmap(Z)),ee&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,Y),Ce.resetDefaultState(),z=-1,ie=null,b.pop(),b.length>0?(S=b[b.length-1],je.setTextureUnits(S.state.textureUnits),V===!0&&pe.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,H!==null&&H.renderEnd()};function Rc(A,Y,re,ee){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Be=Y.isArrayCamera?G:O;if(!A.frustumCulled||A.intersectsFrustum(Be)){ee&&de.setFromMatrixPosition(A.matrixWorld).applyMatrix4(J);let Re=xe.update(A),Ue=A.material;Ue.visible&&w.push(A,Re,Ue,re,de.z,null,Y)}}else if(A.isMesh||A.isLine||A.isPoints){let Be=Y.isArrayCamera?G:O;if(!A.frustumCulled||A.intersectsFrustum(Be)){let Re=xe.update(A),Ue=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),de.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),de.copy(Re.boundingSphere.center)),de.applyMatrix4(A.matrixWorld).applyMatrix4(J)),Array.isArray(Ue)){let Ye=Re.groups;for(let $e=0,ut=Ye.length;$e<ut;$e++){let ze=Ye[$e],ct=Ue[ze.materialIndex];ct&&ct.visible&&w.push(A,Re,ct,re,de.z,ze,Y)}}else Ue.visible&&w.push(A,Re,Ue,re,de.z,null,Y)}}}let Ee=A.children;for(let Be=0,Re=Ee.length;Be<Re;Be++)Rc(Ee[Be],Y,re,ee)}function Sd(A,Y,re,ee){let{opaque:te,transmissive:Ee,transparent:Be}=A;S.setupLightsView(re),V===!0&&pe.setGlobalState(E.clippingPlanes,re),ee&&_e.viewport(ue.copy(ee)),te.length>0&&oa(te,Y,re),Ee.length>0&&oa(Ee,Y,re),Be.length>0&&oa(Be,Y,re),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function wd(A,Y,re,ee){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ee.id]===void 0){let ze=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ee.id]=new An(1,1,{generateMipmaps:!0,type:ze?jn:bn,minFilter:Un,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Ee=S.state.transmissionRenderTarget[ee.id],Be=ee.viewport||ue;Ee.setSize(Be.z*E.transmissionResolutionScale,Be.w*E.transmissionResolutionScale);let Re=E.getRenderTarget(),Ue=E.getActiveCubeFace(),Ye=E.getActiveMipmapLevel();E.setRenderTarget(Ee),E.getClearColor(ce),Me=E.getClearAlpha(),Me<1&&E.setClearColor(16777215,.5),E.clear(),X&&Oe.render(re);let $e=E.toneMapping;E.toneMapping=li;let ut=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),S.setupLightsView(ee),V===!0&&pe.setGlobalState(E.clippingPlanes,ee),oa(A,re,ee),je.updateMultisampleRenderTarget(Ee),je.updateRenderTargetMipmap(Ee),et.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ct=0,Ut=Y.length;ct<Ut;ct++){let Tt=Y[ct],{object:Mt,geometry:tn,material:ke,group:cn}=Tt;if(ke.side===Ft&&Mt.layers.test(ee.layers)){let _t=ke.side;ke.side=pn,ke.needsUpdate=!0,Td(Mt,re,ee,tn,ke,cn),ke.side=_t,ke.needsUpdate=!0,ze=!0}}ze===!0&&(je.updateMultisampleRenderTarget(Ee),je.updateRenderTargetMipmap(Ee))}E.setRenderTarget(Re,Ue,Ye),E.setClearColor(ce,Me),ut!==void 0&&(ee.viewport=ut),E.toneMapping=$e}function oa(A,Y,re){let ee=Y.isScene===!0?Y.overrideMaterial:null;for(let te=0,Ee=A.length;te<Ee;te++){let Be=A[te],{object:Re,geometry:Ue,group:Ye}=Be,$e=Be.material;$e.allowOverride===!0&&ee!==null&&($e=ee),Re.layers.test(re.layers)&&Td(Re,Y,re,Ue,$e,Ye)}}function Td(A,Y,re,ee,te,Ee){H!==null&&te.isNodeMaterial&&H.setObject(A,te),A.onBeforeRender(E,Y,re,ee,te,Ee),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(E,Y,re,ee,A,Ee),te.transparent===!0&&te.side===Ft&&te.forceSinglePass===!1?(te.side=pn,te.needsUpdate=!0,E.renderBufferDirect(re,Y,ee,te,A,Ee),te.side=ai,te.needsUpdate=!0,E.renderBufferDirect(re,Y,ee,te,A,Ee),te.side=Ft):E.renderBufferDirect(re,Y,ee,te,A,Ee),A.onAfterRender(E,Y,re,ee,te,Ee)}function Ad(A){let Y=0;for(let re of A)re.texture!==null&&Y++;return Y}function Fr(A,Y,re){Y.isScene!==!0&&(Y=q);let ee=qe.get(A),te=S.state.lights,Ee=S.state.shadowsArray,Be=te.state.version,Re=me.getParameters(A,te.state,Ee,Y,re,S.state.lightProbeGridArray),Ue=me.getProgramCacheKey(Re),Ye=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Y.environment:null,ee.fog=Y.fog;let $e=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=I.get(A.envMap||ee.environment,$e),ee.envMapRotation=ee.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",st),Ye=new Map,ee.programs=Ye,ee.programVariants=new Map);let ut=Ye.get(Ue);if(ut!==void 0){if(ee.currentProgram===ut&&ee.lightsStateVersion===Be)return Rd(A,Re),ut}else Re.uniforms=me.getUniforms(A),H!==null&&A.isNodeMaterial&&H.build(A,re,Re),A.onBeforeCompile(Re,E),ut=me.acquireProgram(Re,Ue),Ye.set(Ue,ut),ee.uniforms=Re.uniforms;let ze=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=pe.uniform),Rd(A,Re),ee.needsLights=cg(A),ee.lightsStateVersion=Be,ee.needsLights&&(ze.ambientLightColor.value=te.state.ambient,ze.sunLights.value=te.state.sun,ze.sunLightShadows.value=te.state.sunShadow,ze.directionalLights.value=te.state.directional,ze.directionalLightShadows.value=te.state.directionalShadow,ze.spotLights.value=te.state.spot,ze.spotLightShadows.value=te.state.spotShadow,ze.rectAreaLights.value=te.state.rectArea,ze.ltc_1.value=te.state.rectAreaLTC1,ze.ltc_2.value=te.state.rectAreaLTC2,ze.pointLights.value=te.state.point,ze.pointLightShadows.value=te.state.pointShadow,ze.hemisphereLights.value=te.state.hemi,ze.sunShadowMatrix.value=te.state.sunShadowMatrix,ze.sunShadowCascade.value=te.state.sunShadowCascade,ze.directionalShadowMatrix.value=te.state.directionalShadowMatrix,ze.spotLightMatrix.value=te.state.spotLightMatrix,ze.spotLightMap.value=te.state.spotLightMap,ze.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.numLightProbeGrids=Ad(S.state.lightProbeGridArray),ee.currentProgram=ut,ee.uniformsList=null,ut}function og(A,Y,re,ee,te){let Ee=qe.get(A),Be=Ee.currentProgram.id+","+ee+","+te,Re=Ee.programVariants.get(Be);return Re===void 0?(Re=Fr(A,Y,re),Ee.programVariants.set(Be,Re)):(Ee.currentProgram=Re,Ee.uniformsList=null,Ee.outputColorSpace=ee,Ee.toneMapping=te),Re}function Ed(A){if(A.uniformsList===null){let Y=A.currentProgram.getUniforms();A.uniformsList=Tr.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function Rd(A,Y){let re=qe.get(A);re.outputColorSpace=Y.outputColorSpace,re.batching=Y.batching,re.batchingColor=Y.batchingColor,re.instancing=Y.instancing,re.instancingColor=Y.instancingColor,re.instancingMorph=Y.instancingMorph,re.skinning=Y.skinning,re.morphTargets=Y.morphTargets,re.morphNormals=Y.morphNormals,re.morphColors=Y.morphColors,re.morphTargetsCount=Y.morphTargetsCount,re.numClippingPlanes=Y.numClippingPlanes,re.numIntersection=Y.numClipIntersection,re.vertexAlphas=Y.vertexAlphas,re.vertexTangents=Y.vertexTangents,re.toneMapping=Y.toneMapping}function ag(A,Y,re,ee,te){Y.isScene!==!0&&(Y=q),je.resetTextureUnits();let Ee=Y.fog,Be=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?Y.environment:null,Re=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ot.workingColorSpace,Ue=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ye=I.get(ee.envMap||Be,Ue),$e=ee.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ut=!!re.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ze=!!re.morphAttributes.position,ct=!!re.morphAttributes.normal,Ut=!!re.morphAttributes.color,Tt=li;ee.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Tt=E.toneMapping);let Mt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,tn=Mt!==void 0?Mt.length:0,ke=qe.get(ee),cn=S.state.lights;if(V===!0&&(j===!0||A!==ie)){let Et=A===ie&&ee.id===z;pe.setState(ee,A,Et)}let _t=!1,us=!1;ee.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==cn.state.version||te.isBatchedMesh&&ke.batching===!1||!te.isBatchedMesh&&ke.batching===!0||te.isBatchedMesh&&ke.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&ke.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&ke.instancing===!1||!te.isInstancedMesh&&ke.instancing===!0||te.isSkinnedMesh&&ke.skinning===!1||!te.isSkinnedMesh&&ke.skinning===!0||te.isInstancedMesh&&ke.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&ke.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&ke.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&ke.instancingMorph===!1&&te.morphTexture!==null||ke.envMap!==Ye||ee.fog===!0&&ke.fog!==Ee||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==pe.numPlanes||ke.numIntersection!==pe.numIntersection)||ke.vertexAlphas!==$e||ke.vertexTangents!==ut||ke.morphTargets!==ze||ke.morphNormals!==ct||ke.morphColors!==Ut||ke.morphTargetsCount!==tn||ke.numLightProbeGrids!==Ad(S.state.lightProbeGridArray)?_t=!0:(ke.outputColorSpace!==Re||ke.toneMapping!==Tt)&&(us=!0):(_t=!0,ke.__version=ee.version);let nn=ke.currentProgram;(_t===!0||us===!0)&&(nn=us===!0?og(ee,Y,te,Re,Tt):Fr(ee,Y,te),H&&ee.isNodeMaterial&&H.onUpdateProgram(ee,nn,ke));let aa=!1,Vi=!1,ds=!1,pt=nn.getUniforms(),Kt=ke.uniforms;if(_e.useProgram(nn.program)&&(aa=!0,Vi=!0,ds=!0),ee.id!==z&&(z=ee.id,Vi=!0),aa||ie!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pt.setValue(W,"projectionMatrix",A.projectionMatrix),pt.setValue(W,"viewMatrix",A.matrixWorldInverse);let Ht=pt.map.cameraPosition;Ht!==void 0&&Ht.setValue(W,le.setFromMatrixPosition(A.matrixWorld)),lt.logarithmicDepthBuffer&&pt.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&pt.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),ie!==A&&(ie=A,Vi=!0,ds=!0)}if(ke.needsLights&&(cn.state.sunShadowMap.length>0&&pt.setValue(W,"sunShadowMap",cn.state.sunShadowMap,je),cn.state.directionalShadowMap.length>0&&pt.setValue(W,"directionalShadowMap",cn.state.directionalShadowMap,je),cn.state.spotShadowMap.length>0&&pt.setValue(W,"spotShadowMap",cn.state.spotShadowMap,je),cn.state.pointShadowMap.length>0&&pt.setValue(W,"pointShadowMap",cn.state.pointShadowMap,je)),te.isSkinnedMesh){pt.setOptional(W,te,"bindMatrix"),pt.setOptional(W,te,"bindMatrixInverse");let Et=te.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),pt.setValue(W,"boneTexture",Et.boneTexture,je))}te.isBatchedMesh&&(pt.setOptional(W,te,"batchingTexture"),pt.setValue(W,"batchingTexture",te._matricesTexture,je),pt.setOptional(W,te,"batchingIdTexture"),pt.setValue(W,"batchingIdTexture",te._indirectTexture,je),pt.setOptional(W,te,"batchingColorTexture"),te._colorsTexture!==null&&pt.setValue(W,"batchingColorTexture",te._colorsTexture,je));let zn=re.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&k.update(te,re,nn),(Vi||ke.receiveShadow!==te.receiveShadow)&&(ke.receiveShadow=te.receiveShadow,pt.setValue(W,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&Y.environment!==null&&(Kt.envMapIntensity.value=Y.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=NM()),Vi){if(pt.setValue(W,"toneMappingExposure",E.toneMappingExposure),ke.needsLights&&lg(Kt,ds),Ee&&ee.fog===!0&&we.refreshFogUniforms(Kt,Ee),we.refreshMaterialUniforms(Kt,ee,P,Fe,S.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Et=y,Ht=0;for(let Qn of S.state.lightProbeGridArray)Qn.texture!==null&&(Et.textures[Ht]=Qn.texture,Et.min[Ht]=Qn.boundingBox.min,Et.max[Ht]=Qn.boundingBox.max,Et.resolution[Ht]=Qn.resolution,Et.intensity[Ht]=Qn.intensity,Ht++);for(let Qn in Et)Et[Qn].length=Ht;Kt.probesSH.value=Et.textures,Kt.probesMin.value=Et.min,Kt.probesMax.value=Et.max,Kt.probesResolution.value=Et.resolution,Kt.probesIntensity.value=Et.intensity}Tr.upload(W,Ed(ke),Kt,je)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Tr.upload(W,Ed(ke),Kt,je),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&pt.setValue(W,"center",te.center),pt.setValue(W,"modelViewMatrix",te.modelViewMatrix),pt.setValue(W,"normalMatrix",te.normalMatrix),pt.setValue(W,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let Et=ee.uniformsGroups;for(let Ht=0,Qn=Et.length;Ht<Qn;Ht++){let Pd=Et[Ht];Le.update(Pd,nn),Le.bind(Pd,nn)}}return nn}function lg(A,Y){A.ambientLightColor.needsUpdate=Y,A.sunLights.needsUpdate=Y,A.sunLightShadows.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function cg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,Y,re){let ee=qe.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=Y,qe.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:re,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){let re=qe.get(A);re.__webglFramebuffer=Y,re.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,re=0){Z=A,ne=Y,B=re;let ee=null,te=!1,Ee=!1;if(A){let Re=qe.get(A);if(Re.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(W.FRAMEBUFFER,Re.__webglFramebuffer),ue.copy(A.viewport),be.copy(A.scissor),We=A.scissorTest,_e.viewport(ue),_e.scissor(be),_e.setScissorTest(We),z=-1;return}else if(Re.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(Re.__hasExternalTextures)je.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let $e=A.depthTexture;if(Re.__boundDepthTexture!==$e){if($e!==null&&qe.has($e)&&(A.width!==$e.image.width||A.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ee=!0);let Ye=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[Y])?ee=Ye[Y][re]:ee=Ye[Y],te=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?ee=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?ee=Ye[re]:ee=Ye,ue.copy(A.viewport),be.copy(A.scissor),We=A.scissorTest}else ue.copy(F).multiplyScalar(P).round(),be.copy(ae).multiplyScalar(P).round(),We=se;if(re!==0&&(ee=N),_e.bindFramebuffer(W.FRAMEBUFFER,ee)&&_e.drawBuffers(A,ee),_e.viewport(ue),_e.scissor(be),_e.setScissorTest(We),te){let Re=qe.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re.__webglTexture,re)}else if(Ee){let Re=Y;for(let Ue=0;Ue<A.textures.length;Ue++){let Ye=qe.get(A.textures[Ue]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ue,Ye.__webglTexture,re,Re)}}else if(A!==null&&re!==0){let Re=qe.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Re.__webglTexture,re)}z=-1};function Cd(A){let Y=qe.get(A);return(Y.__readFormat!==A.format||Y.__readType!==A.type)&&(Y.__readFormat=A.format,Y.__readType=A.type,Y.__formatReadable=lt.textureFormatReadable(A.format),Y.__typeReadable=lt.textureTypeReadable(A.type)),Y}this.readRenderTargetPixels=function(A,Y,re,ee,te,Ee,Be,Re=0){if(!(A&&A.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ye=_e.getBoundFramebuffer(W.READ_FRAMEBUFFER);_e.bindFramebuffer(W.READ_FRAMEBUFFER,Ue);try{let $e=A.textures[Re],ut=$e.format,ze=$e.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Re);let ct=Cd($e);if(ct.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-ee&&re>=0&&re<=A.height-te&&W.readPixels(Y,re,ee,te,Se.convert(ut),Se.convert(ze),Ee)}finally{_e.bindFramebuffer(W.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,Y,re,ee,te,Ee,Be,Re=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(Y>=0&&Y<=A.width-ee&&re>=0&&re<=A.height-te){let Ye=_e.getBoundFramebuffer(W.READ_FRAMEBUFFER);_e.bindFramebuffer(W.READ_FRAMEBUFFER,Ue);let $e=A.textures[Re],ut=$e.format,ze=$e.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Re);let ct=Cd($e);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ut),W.bufferData(W.PIXEL_PACK_BUFFER,Ee.byteLength,W.STREAM_READ),W.readPixels(Y,re,ee,te,Se.convert(ut),Se.convert(ze),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(W.READ_FRAMEBUFFER,Ye);let Tt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await fp(W,Tt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ut),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ee),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ut),W.deleteSync(Tt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,re=0){let ee=Math.pow(2,-re),te=Math.floor(A.image.width*ee),Ee=Math.floor(A.image.height*ee),Be=Y!==null?Y.x:0,Re=Y!==null?Y.y:0;je.setTexture2D(A,0),_e.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,re,0,0,Be,Re,te,Ee),_e.unbindTexture()},this.copyTextureToTexture=function(A,Y,re=null,ee=null,te=0,Ee=0){let Be,Re,Ue,Ye,$e,ut,ze,ct,Ut,Tt=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(re!==null)Be=re.max.x-re.min.x,Re=re.max.y-re.min.y,Ue=re.isBox3?re.max.z-re.min.z:1,Ye=re.min.x,$e=re.min.y,ut=re.isBox3?re.min.z:0;else{let pt=Math.pow(2,-te);Be=Math.floor(A.width*pt),Re=Math.floor(A.height*pt),A.isDataArrayTexture?Ue=Tt.depth:A.isData3DTexture?Ue=Math.floor(Tt.depth*pt):Ue=1,Ye=0,$e=0,ut=0}ee!==null?(ze=ee.x,ct=ee.y,Ut=ee.z):(ze=0,ct=0,Ut=0);let Mt=Se.convert(Y.format),tn=Se.convert(Y.type),ke;Y.isData3DTexture?(je.setTexture3D(Y,0),ke=W.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(je.setTexture2DArray(Y,0),ke=W.TEXTURE_2D_ARRAY):(je.setTexture2D(Y,0),ke=W.TEXTURE_2D),_e.activeTexture(W.TEXTURE0),_e.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Y.flipY),_e.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),_e.pixelStorei(W.UNPACK_ALIGNMENT,Y.unpackAlignment);let cn=_e.getParameter(W.UNPACK_ROW_LENGTH),_t=_e.getParameter(W.UNPACK_IMAGE_HEIGHT),us=_e.getParameter(W.UNPACK_SKIP_PIXELS),nn=_e.getParameter(W.UNPACK_SKIP_ROWS),aa=_e.getParameter(W.UNPACK_SKIP_IMAGES);_e.pixelStorei(W.UNPACK_ROW_LENGTH,Tt.width),_e.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Tt.height),_e.pixelStorei(W.UNPACK_SKIP_PIXELS,Ye),_e.pixelStorei(W.UNPACK_SKIP_ROWS,$e),_e.pixelStorei(W.UNPACK_SKIP_IMAGES,ut);let Vi=A.isDataArrayTexture||A.isData3DTexture,ds=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){let pt=qe.get(A),Kt=qe.get(Y),zn=qe.get(pt.__renderTarget),Et=qe.get(Kt.__renderTarget);_e.bindFramebuffer(W.READ_FRAMEBUFFER,zn.__webglFramebuffer),_e.bindFramebuffer(W.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ht=0;Ht<Ue;Ht++)Vi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,te,ut+Ht),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.get(Y).__webglTexture,Ee,Ut+Ht)),W.blitFramebuffer(Ye,$e,Ye+Be,$e+Re,ze,ct,ze+Be,ct+Re,W.DEPTH_BUFFER_BIT,W.NEAREST);_e.bindFramebuffer(W.READ_FRAMEBUFFER,null),_e.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||qe.has(A)){let pt=qe.get(A),Kt=qe.get(Y);_e.bindFramebuffer(W.READ_FRAMEBUFFER,K),_e.bindFramebuffer(W.DRAW_FRAMEBUFFER,$);for(let zn=0;zn<Ue;zn++)Vi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pt.__webglTexture,te,ut+zn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,pt.__webglTexture,te),ds?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Kt.__webglTexture,Ee,Ut+zn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Kt.__webglTexture,Ee),te!==0?W.blitFramebuffer(Ye,$e,Ye+Be,$e+Re,ze,ct,ze+Be,ct+Re,W.COLOR_BUFFER_BIT,W.NEAREST):ds?W.copyTexSubImage3D(ke,Ee,ze,ct,Ut+zn,Ye,$e,Be,Re):W.copyTexSubImage2D(ke,Ee,ze,ct,Ye,$e,Be,Re);_e.bindFramebuffer(W.READ_FRAMEBUFFER,null),_e.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ds?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(ke,Ee,ze,ct,Ut,Be,Re,Ue,Mt,tn,Tt.data):Y.isCompressedArrayTexture?W.compressedTexSubImage3D(ke,Ee,ze,ct,Ut,Tt.width,Tt.height,Ue,Mt,Tt.data):W.texSubImage3D(ke,Ee,ze,ct,Ut,Be,Re,Ue,Mt,tn,Tt):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ee,ze,ct,Be,Re,Mt,tn,Tt.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ee,ze,ct,Tt.width,Tt.height,Mt,Tt.data):W.texSubImage2D(W.TEXTURE_2D,Ee,ze,ct,Be,Re,Mt,tn,Tt);_e.pixelStorei(W.UNPACK_ROW_LENGTH,cn),_e.pixelStorei(W.UNPACK_IMAGE_HEIGHT,_t),_e.pixelStorei(W.UNPACK_SKIP_PIXELS,us),_e.pixelStorei(W.UNPACK_SKIP_ROWS,nn),_e.pixelStorei(W.UNPACK_SKIP_IMAGES,aa),Ee===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&W.generateMipmap(ke),_e.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){ne=0,B=0,Z=null,_e.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var tm={type:"change"},vu={type:"start"},im={type:"end"},dc=new si,nm=new un,UM=Math.cos(70*wr.DEG2RAD),Yt=new D,Sn=2*Math.PI,yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yu=1e-6,fc=class extends Co{constructor(e,t=null){super(e,t),this.state=yt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new zt,this._lastTargetPosition=new D,this._quat=new zt().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xr,this._sphericalDelta=new xr,this._scale=1,this._panOffset=new D,this._rotateStart=new oe,this._rotateEnd=new oe,this._rotateDelta=new oe,this._panStart=new oe,this._panEnd=new oe,this._panDelta=new oe,this._dollyStart=new oe,this._dollyEnd=new oe,this._dollyDelta=new oe,this._dollyDirection=new D,this._mouse=new oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=FM.bind(this),this._onPointerDown=OM.bind(this),this._onPointerUp=BM.bind(this),this._onContextMenu=XM.bind(this),this._onMouseWheel=GM.bind(this),this._onKeyDown=VM.bind(this),this._onTouchStart=HM.bind(this),this._onTouchMove=WM.bind(this),this._onMouseDown=kM.bind(this),this._onMouseMove=zM.bind(this),this._interceptControlDown=qM.bind(this),this._interceptControlUp=YM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=yt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(tm),this.update(),this.state=yt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Yt.copy(t).sub(this.target),Yt.applyQuaternion(this._quat),this._spherical.setFromVector3(Yt),this.autoRotate&&this.state===yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Yt.setFromSpherical(this._spherical),Yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Yt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(dc.origin.copy(this.object.position),dc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dc.direction))<UM?this.object.lookAt(this.target):(nm.setFromNormalAndCoplanarPoint(this.object.up,this.target),dc.intersectPlane(nm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yu||this._lastTargetPosition.distanceToSquared(this.target)>yu?(this.dispatchEvent(tm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Sn/60*this.autoRotateSpeed*e:Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Yt.setFromMatrixColumn(t,0),Yt.multiplyScalar(-e),this._panOffset.add(Yt)}_panUp(e,t){this.screenSpacePanning===!0?Yt.setFromMatrixColumn(t,1):(Yt.setFromMatrixColumn(t,0),Yt.crossVectors(this.object.up,Yt)),Yt.multiplyScalar(e),this._panOffset.add(Yt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Yt.copy(s).sub(this.target);let r=Yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function OM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function FM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function BM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(im),this.state=yt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function kM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=yt.DOLLY;break;case ts.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}break;case ts.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=yt.PAN}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(vu)}function zM(i){switch(this.state){case yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function GM(i){this.enabled===!1||this.enableZoom===!1||this.state!==yt.NONE||(i.preventDefault(),this.dispatchEvent(vu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(im))}function VM(i){this.enabled!==!1&&this._handleKeyDown(i)}function HM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1){this.state=yt.NONE;break}this._handleTouchStartRotate(i),this.state=yt.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1){this.state=yt.NONE;break}this._handleTouchStartPan(i),this.state=yt.TOUCH_PAN;break;default:this.state=yt.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=yt.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=yt.TOUCH_DOLLY_ROTATE;break;default:this.state=yt.NONE}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(vu)}function WM(i){switch(this._trackPointer(i),this.state){case yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=yt.NONE}}function XM(i){this.enabled!==!1&&i.preventDefault()}function qM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function YM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qo=fs(Br(),1);function Mu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ht;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=sm(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=sm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function sm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?an:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Jt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var ZM=new Float64Array(1),TT=new Int32Array(ZM.buffer);function bu(i,e){if(e===Hh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Sr||e===ko){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Sr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ie=(i,e)=>new He(i).multiplyScalar(e),KM=new D(0,1,0);function $n(){let i=[],e=[];function t(d,u,f=0,p=0,x=0,m,g=!1){let v=d.index?d.toNonIndexed():d;m&&v.applyQuaternion(m),v.translate(f,p,x),v.deleteAttribute("uv");let M=new He(u),y=new Float32Array(v.attributes.position.count*3);for(let w=0;w<y.length;w+=3)M.toArray(y,w);v.setAttribute("color",new Ze(y,3)),(g?e:i).push(v)}function n(d,u,f,p,x,m,g,v=0){let M=new yn(u,f,p);v&&M.rotateX(v),t(M,d,x,m,g)}function s(d,u,f,p,x,m,g=u,v=24){t(new $i(g,u,f,v),d,p,x,m)}function r(d,u,f,p,x=p){let m=new D(...u),g=new D(...f),v=g.clone().sub(m),M=v.length(),y=x?new yn(p,M,x):new $i(p,p,M,10);t(y,d,...m.lerp(g,.5),new zt().setFromUnitVectors(KM,v.normalize()))}let o=(d,u,f,p)=>r(d,u,f,p,0);function a(d,u,f=!1){let p=[];for(let m=2;m<u.length;m++)p.push(...u[0],...u[m-1],...u[m]);let x=new ht;x.setAttribute("position",new Ze(p,3)),x.computeVertexNormals(),t(x,d,0,0,0,null,f)}function l(d,u,f,p,x){let m=new en,g=new vn;m.absarc(0,0,u,0,2*Math.PI,!1),g.absarc(0,0,f,0,2*Math.PI,!0),m.holes.push(g);let v=new As(m,{depth:x,bevelEnabled:!1,curveSegments:24});t(v.rotateX(-Math.PI/2),d,0,p,0)}function c(d){for(let u of[...i,...e]){let f=u.attributes.position;for(let p=0;p<f.count;p++)f.setY(p,d(f.getY(p)));u.computeVertexNormals()}}function h(){let d=new ft(Mu(i),new on({vertexColors:!0,flatShading:!0,roughness:.82}));if(d.castShadow=d.receiveShadow=!0,e.length){let u=new ft(Mu(e),new on({vertexColors:!0,side:Ft,roughness:.23,transparent:!0,opacity:.46,depthWrite:!1}));u.name="glazing",u.renderOrder=Number.MAX_SAFE_INTEGER,d.add(u)}return d}return{add:t,box:n,cylinder:s,beam:r,rod:o,panel:a,ring:l,mapHeight:c,build:h}}var rs=Math.PI*2,wu=7753785,jM=new D(0,1,0),gt=(i,e,t)=>[e*Math.cos(i),t,e*Math.sin(i)],JM={tree:i=>Math.min(10,1.4+i),shrub:i=>Math.min(1.8,.2+i*.68),apple:i=>Math.min(6,.9+.83*i),cherry:i=>Math.min(7,1.15+.87*i),birch:i=>Math.min(17,1.9+1.7*i),spruce:i=>Math.min(15,.85+1.9*i),currant:i=>Math.min(2,.22+.7*i),lavender:i=>Math.min(1,.15+.6*i)},cm=({species:i,kind:e,shape:t})=>{let n=qo.default[i],s=Math.max(t.width,t.depth);return JM[i||e]?.(s)??n.height};function Pt(i,e,t,n,s=wu){let r=new D(...t).sub(new D(...e)),o=new D(...e).lerp(new D(...t),.5);i.add(new $i(n*.53,n,r.length(),9),s,...o,new zt().setFromUnitVectors(jM,r.normalize()))}function dt(i,e,t,n,s=n,r=0,o=0){i.add(new $t(n,o).rotateY(r).scale(1,s/n,1),e,...t)}function $M(i,e){Pt(i,[0,0,0],[0,4.8,0],.32);let t=[1,1.35,.82,1.15,1.52].map(n=>Ie(e,n));for(let n=0;n<15;n++){let s=n*2.4,r=n<8?2.05:n<14?1.45:0,o=[r*Math.sin(s),4.05+n*.18+.31*Math.cos(n*3),r*Math.cos(s)];Pt(i,[0,1.65+n*.14,0],o,.15);let a=new $t(1.53,1).scale(1,1.08,.95).rotateX(s).rotateY(n);i.add(a,t[n%5],...o)}}function QM(i,e){for(let t=0;t<7;t++){let n=t*Math.PI/3,s=t===6?0:.26;dt(i,Ie(e,.85+t%3*.15),[s*Math.sin(n),s?.21:.42,s*Math.cos(n)],.27,.27,n,1)}}function rm(i,e,t){let n=t?6306096:wu;Pt(i,[0,0,0],[0,2.35,0],.18,n);for(let s=0;s<13;s++){let r=s*2.4,o=s<8,a=o?1.19:.57,l=(o?2.32:3.16)+.17*Math.cos(s*3),c=gt(r,a,l);Pt(i,[0,o?1.02:1.5,0],c,.094,n);let h=Ie(e,[1,.87,1.22,1.38,.75][s%5]);t&&s%3!==0&&h.lerp(Ie(16758477,1),.48),dt(i,h,c,.94,t?.68:.86,s,1);for(let d=0;d<(t?6:3);d++){let u=r+(d%3-1)*.92,f=d<3?(d-1)*.61:1.14,p=c[0]+.91*Math.cos(f)*Math.cos(u),x=c[2]+.91*Math.cos(f)*Math.sin(u),m=l+(t?.66:.83)*Math.sin(f);if(t)for(let g=0;g<3;g++)dt(i,g===0?16748981:16772079,[p+.081*Math.sin(g*2.1),m+g*.035,x+.081*Math.cos(g*2.1)],.113);else dt(i,d===2?16740390:14889505,[p,m,x],.125,.138,s),dt(i,11586888,[p+.04,m+.119,x],.072,.036)}}dt(i,t?16764120:Ie(e,1.34),[0,3.54,0],.74,.57,0,1)}function eb(i,e){Pt(i,[0,0,0],[0,7.4,0],.19,16775388);for(let n=0;n<16;n++){let s=n*2.41;dt(i,5328453,gt(s,.17-n*.004,.22+n*.28),.093,.05,n)}for(let n=0;n<15;n++){let s=n*2.4,r=4.1+n*.32,o=1.52-n*.062,a=gt(s,o,r);Pt(i,[0,r-1.65,0],a,.066,16775388),dt(i,Ie(e,1+n%4*.23),a,.74,1.27,n,1);for(let l of[-1,1]){let c=gt(s+l*.26,o+.42,r-.68);Pt(i,a,c,.022,9861462),dt(i,Ie(e,l>0?.85:1.22),c,.39,.98,n)}}dt(i,Ie(e,1.5),[0,9,0],.93,1.52,.5,1)}function tb(i,e){i.cylinder(wu,.14,5,0,2.5,0,.075,9);for(let t=0;t<7;t++){let n=.81+t*.91,s=1.84-t*.208,r=t===6?1.37:2.08,o=Ie(e,.72+.14*t),a=Array.from({length:24},(l,c)=>gt(c*rs/24+t*.29,s*(c%2?.64:1-.064*Math.cos(c*3)),n+(c%2?.34:0)+.09*Math.sin(c*7)));for(let l=0;l<a.length;l++){let c=a[l],h=a[(l+1)%a.length];i.panel(Ie(o,l%2?1:.83),[c,[0,n+r,0],h]),i.panel(Ie(o,.62),[c,h,[0,n+.08,0]])}}}function nb(i,e){for(let t=0;t<11;t++){let n=t*2.4,s=.6+t%3*.13,r=t<8?.44:.17,o=gt(n,r,s);if(Pt(i,[0,0,0],o,.033),dt(i,Ie(e,1+t%4*.14),o,.31,.33,t,1),t<8)for(let a=0;a<6;a++){let l=gt(n+.082*Math.sin(a*2),r+.285,s+.1-a*.058);dt(i,a%2?3481913:4730454,l,.057),dt(i,12754887,[l[0],l[1]+.047,l[2]],.017)}}}function ib(i,e){for(let t=0;t<35;t++){let n=t*2.4,s=.34*Math.sqrt((t+.3)/35),r=.64-s*.78+.045*Math.sin(t*3),o=gt(n,s*.25,.012),a=gt(n,s,r);Pt(i,o,a,.009,5863760),dt(i,Ie(7837029,1+t%3*.18),gt(n,s*.63,.13),.085,.15,t);for(let l=0;l<4;l++)dt(i,Ie(e,1+l*.19),gt(n,s*(.84+l*.055),r-.114+l*.038),.032-l*.002,.045,n)}}function sb(i,e){Pt(i,[0,0,0],[0,3.3,0],.16);for(let t=0;t<14;t++){let n=t*2.4,s=t<9?1.25:.55,r=3+.13*t+.14*Math.cos(t*3),o=gt(n,s,r);Pt(i,[0,1.2+t*.13,0],o,.09),dt(i,Ie(e,1+t%4*.15),o,.81,.76,n,1);for(let a=0;a<2;a++){let[l,c,h]=gt(n+(a-.5)*.45,s+.74,r-.13);for(let d=0;d<6;d++)dt(i,d%2?16344343:13514784,[l+.12*Math.sin(d*2.4),c-d*.05,h+.12*Math.cos(d*2.4)],.095)}}}function om(i,e,t){t||Pt(i,[0,0,0],[0,2.7,0],.085);for(let n=0;n<30;n++){let s=n*2.4,r=n/30,o=t?.88*Math.sqrt(1-r):.39*(1-r**2),a=t?.09+.11*r:.64+r*2.3,l=gt(s,o,a);t&&Pt(i,[0,0,0],l,.03);let c=new $t(1,1).scale(t?.32:.163,t?.11:.55,t?.164:.16).rotateZ(t?.09:.21).rotateY(-s);i.add(c,Ie(e,1+n%5*.11),...l)}}function Rr(i,e,t){let n=t==="ninebark"||t==="dogwood",s=n?e:t==="peony"?3696445:5538619,r=t==="lilac"||t==="hydrangea",o=n?16379874:e,a=t==="cinquefoil"?19:13;for(let l=0;l<a;l++){let c=l*2.4,h=(l+.5)/a,d=.62*Math.sqrt(1-h),u=.45+h*.43+.09*Math.sin(l*3),f=gt(c,d,u);if(Pt(i,[0,0,0],f,.026,t==="dogwood"?11285812:5862197),dt(i,Ie(s,1+l%5*.13),f,.31,.31,l,1),n&&l%2)continue;let p=t==="peony"?.16:t==="hydrangea"?.14:t==="lilac"?.095:.08,[x,m,g]=gt(c,d+.14,u+.27),v=r?3:1;for(let M=0;M<v;M++){let y=p*(1-M*.27);for(let w=0;w<5;w++){let S=w*rs/5;dt(i,Ie(o,1+w%3*.14),[x+y*.64*Math.cos(S),m+M*p*.87,g+y*.64*Math.sin(S)],y*.7,y*(r?.92:.48),w)}}r||dt(i,t==="peony"?Ie(e,1.3):14525505,[x,m+p*.4,g],p*.57)}}function Su(i,e,t){let n=t==="hosta",s=t==="iris";for(let r=0;r<24;r++){let o=r*2.4,a=r/24,l=s?.38:.26,c=(n?1.22:s?.69:1.06)*(1-a*.75),h=new $t(1,1).scale(s?.016:.04,l,n?.139:s?.033:.084).rotateZ(-c).rotateY(-o);i.add(h,Ie(n?e:s?5669192:5339208,1+r%4*.16),...gt(o,l*Math.sin(c),l*Math.cos(c)))}if(!n)for(let r=0;r<7;r++){let o=r*2.4,a=.34*Math.sqrt(1-r/7),l=gt(o,a,.79+.037*r+.04*Math.sin(r*3));Pt(i,[0,0,0],l,.012,5666109);let[c,h,d]=l;for(let u=0;u<(s?6:11);u++){let f=u*rs/(s?6:11),p=s&&u%2?-1.04:.36,x=new $t(1).scale(.084,.026,s?.054:.032).rotateZ(-p).rotateY(-f);i.add(x,Ie(e,1+u%3*.21),c+.08*Math.cos(f),h-.06*Math.sin(p),d+.08*Math.sin(f))}dt(i,s?16768345:11161124,[c,h+.02,d],s?.023:.053,.045)}}function Cr(i,e,t){let n=qo.default[t].base,s=t.endsWith("Old"),r=t.endsWith("Young"),o=r?7:s?16:12,a=s?.265:r?.078:.16;Pt(i,[0,0,0],[s?.25:0,1.55,0],a);for(let l=0;l<o;l++){let c=l*2.4,h=l/o,d=(s?1.67:r?.76:1.15)*Math.sqrt(1-h),u=1.6+h*(n==="pear"?2.15:s?.96:1.48)+.14*Math.cos(l*4),f=gt(c,d,u),p=gt(c+.3,d*.56,u-.62);Pt(i,[s?.12:0,.72+h*.6,0],p,a*.55),Pt(i,p,f,a*.36);let x=.61+.12*Math.cos(l*4);dt(i,Ie(e,1+l%4*.14),f,x,x*(s?.76:1),l,1);for(let m=0;m<(r?1:3);m++){let g=c+(m-1)*.77,[v,M,y]=gt(g,x*.96,m===2?.17:-.06).map((w,S)=>f[S]+w);if(n==="magnolia"){for(let w=0;w<7;w++){let S=w*rs/7,_=new $t(1).scale(.103,.041,.051).rotateZ(.55).rotateY(-S);i.add(_,w%2?16767717:16775413,v+.08*Math.cos(S),M,y+.08*Math.sin(S))}dt(i,15183179,[v,M+.034,y],.046)}else if(n==="sweetCherry")for(let w of[-1,1]){let S=[v+.06*w,M-.14,y];Pt(i,[v,M,y],S,.008,7302963),dt(i,w>0?12522277:9244712,S,.067)}else{let w={pear:15650885,apple:15615012,peach:16751175,plum:6500746}[n];dt(i,w,[v,M,y],.102,n==="plum"?.13:.105),n==="pear"&&dt(i,13421625,[v,M+.091,y],.067,.098)}}}}function am(i,e,t){let n=qo.default[t].base==="conica",s=n?9:7;Pt(i,[0,0,0],[0,3.75,0],.09),n||dt(i,Ie(e,1.24),[0,3.72,0],.16,.36,0,1);for(let r=0;r<s;r++){let o=r/s,a=(1-o)*.94,l=(n?.22:.72)+o*(n?3.6:3.2);n&&i.cylinder(Ie(e,1+o*.3),a,1.05,0,l+.525,0,0,15);for(let c=0;c<9;c++){let h=c*rs/9+r*1.85,d=gt(h,a,l);n||(Pt(i,[0,l+.2,0],d,.034),dt(i,Ie(e,1.13+o*.2),gt(h,.37*a,l+.18),.26*a,.18+a*.14,h));let u=new $t(1).scale(.36*a,.14+a*.15,.21*a).rotateZ(.24).rotateY(-h);i.add(u,Ie(e,1+c%3*.11+o*.15),...gt(h,.74*a,l+.09))}}}function Wo(i,e,t){let n={elder:3351607,viburnum:15544375,hazel:13144403,cotoneaster:13908001,pyracantha:16742435},s=t==="cotoneaster",r=t==="hazel";for(let o=0;o<14;o++){let a=o*2.4,l=o/14,c=.78*Math.sqrt(1-l),h=.35+l*(s?.23:.84),d=gt(a,c,h);Pt(i,[0,0,0],d,.034),dt(i,Ie(e,1+o%4*.13),d,.365,r?.54:.34,a,1);for(let u=0;u<(r?2:s?4:t==="pyracantha"?12:7);u++){let[f,p,x]=gt(a,c+.32,h+.1);dt(i,n[t],[f+.09*Math.cos(u*2.4),p-.019*u,x+.09*Math.sin(u*2.4)],r?.084:.052)}}}function Xo(i,e,t){let n=t.startsWith("wisteria"),s=t==="wisteriaSmall";for(let r=0;r<3;r++){let o=[0,0,0];for(let a=1;a<=9;a++){let l=a/9,c=r*rs/3+l*4,h=gt(c,.1+l*l*(s?.42:.62),l*1.8);Pt(i,o,h,.024),o=h;let d=.095+l*.14;if(dt(i,Ie(n?6129981:e,1+a%4*.14),h,d,d*.95,c,1),a<5||t==="veitchii")continue;let[u,f,p]=gt(c,Math.hypot(h[0],h[2])+d,h[1]);if(t==="actinidia")dt(i,9613127,[u,f-.09,p],.067,.098);else for(let x=0;x<(n?8:5);x++){let m=(n?.092:.069)*(1-x*.083);dt(i,n?Ie(e,1+x*.09):6044023,[u+.03*Math.cos(x*2.4),f-.037-x*(n?.066:.045),p+.03*Math.sin(x*2.4)],m)}}}}function lm(i,e,t){let n=t==="miscanthus";for(let s=0;s<53;s++){let r=s*2.4,o=.24+.71*(s%11)/10,a=[0,0,0];for(let h=1;h<=4;h++){let d=h/4,u=gt(r,o*d*d,d*(1.31-o*.71)+.23*Math.sin(d*Math.PI)),f=gt(r+Math.PI/2,.034*(1-d*.7),0),p=(x,m)=>x.map((g,v)=>g+m*f[v]);i.panel(Ie(e,1+s%4*.12),[p(a,-1),p(a,1),p(u,1),p(u,-1)]),a=u}if(s>=(n?13:19))continue;let l=gt(r,o*(n?.72:1),1.63-o*(n?.43:.74));Pt(i,[0,0,0],l,.012,9535814);let c=new $t(1,1).scale(.06,n?.265:.18,.058).rotateZ(-o*.54).rotateY(-r);i.add(c,n?15391667:13211236,...l)}}function rb(i,e){for(let t=0;t<31;t++){let n=t*2.4,s=.83*Math.sqrt(t/31);if(dt(i,Ie(e,1+t%4*.12),gt(n,s,.1),.21,.09,t),t%3)continue;let[r,o,a]=gt(n,s,.19);for(let l=0;l<5;l++)dt(i,9009639,[r+.071*Math.cos(l*rs/5),o,a+.071*Math.sin(l*rs/5)],.059,.024);dt(i,16774365,[r,o+.01,a],.029)}}var ob={tree:$M,shrub:QM,rowan:sb,sweetCherry:Cr,plum:Cr,peach:Cr,pear:Cr,magnolia:Cr,larch:am,conica:am,elder:Wo,viburnum:Wo,hazel:Wo,cotoneaster:Wo,pyracantha:Wo,wisteria:Xo,wisteriaSmall:Xo,actinidia:Xo,veitchii:Xo,grape:Xo,miscanthus:lm,pennisetum:lm,periwinkle:rb,thuja:(i,e)=>om(i,e,!1),juniper:(i,e)=>om(i,e,!0),lilac:Rr,hydrangea:Rr,cinquefoil:Rr,ninebark:Rr,dogwood:Rr,peony:Rr,iris:Su,echinacea:Su,hosta:Su,apple:(i,e)=>rm(i,e,!1),cherry:(i,e)=>rm(i,e,!0),birch:eb,spruce:tb,currant:nb,lavender:ib};function hm({kind:i,species:e,color:t}){let n=$n(),s=qo.default[e]?.base||e||i;return(s==="apple"&&e!=="apple"?Cr:ob[s])(n,t,e),n.build()}var Yo=2*Math.PI,ab=6833454,lb=11432256;function Fn(i,e,t,n,s,r,o=r){i.add(new $t(r).scale(1,o/r,1),e,t,n,s)}function pc(i,e,t,n,s,r){if(!r.length)return;let o=t+":"+n;if(!e.has(o)){let d=$n();s(d,n),e.set(o,d.build())}let{geometry:a,material:l}=e.get(o),c=new wi(a,l,r.length);c.name=t,c.castShadow=c.receiveShadow=!0;let h=new Ct;r.forEach(([d,u,f,p,x,m=0,g=1],v)=>{h.position.set(d,u,f),h.scale.set(p,x,p),h.rotation.y=m,h.updateMatrix(),c.setMatrixAt(v,h.matrix),c.setColorAt(v,new He(g,g,g))}),i.add(c)}function cb(i,e){for(let t=0;t<8;t++){let n=t*2.4,s=new $t(1).scale(.27,.45,.25).rotateX(.98).translate(0,.39,.46).rotateY(n);i.add(s,Ie(e,[1,1.42,.77][t%3]))}Fn(i,Ie(e,1.55),0,.6,0,.46,.43)}function hb(i,e){Fn(i,4751938,0,.31,0,.91,.32);for(let t=0;t<5;t++){let n=t*2.4,s=t===4?.08:.54,r=s*Math.cos(n),o=s*Math.sin(n),a=.72+t*.052;i.cylinder(4159289,.036,a,r,a/2,o,.031,5);let l=t===3?16767696:Ie(e,1+t*.17);for(let c=0;c<5;c++)Fn(i,l,r+.18*Math.sin(c*Yo/5),a,o+.18*Math.cos(c*Yo/5),.16,.09);Fn(i,16762700,r,a+.062,o,.144,.095)}}function ub(i,e,{kind:t,color:n,shape:s}){let r=t==="beds",o=t==="flower",a=r?6.4:s.width,l=r?5.4:s.depth,c=$n(),h=[],d=r?.24:o?.145:.53;r&&(c.box(14866621,a,.055,l,0,.0275,0),i.scale.set(s.width/a,1,s.depth/l));for(let u=0;u<(r?6:1);u++){let f=r?.34+u%3*2.02+.84-a/2:0,p=r?.33+Math.floor(u/3)*2.57+1.085-l/2:0,x=r?1.68:a,m=r?2.17:l,g=Math.min(.064,x*.12,m*.12),v=t==="raised"?3:1;for(let S=0;S<v;S++)c.box(S%2?9658421:lb,x,d/v-.009,m,f,(S+.5)*d/v,p);c.box(ab,x-2*g,.032,m-2*g,f,d,p);for(let S of[-1,1])c.box(14392933,g,.065,m,f+S*(x-g)/2,d,p),c.box(14392933,x-2*g,.065,g,f,d,p+S*(m-g)/2);let M=r?3:Math.min(12,Math.max(1,Math.floor(x/.34))),y=r?4:Math.min(24,Math.max(1,Math.floor(m/.34))),w=r?u%2?.185:.222:Math.min(.21,(x-2*g)/M*.5,(m-2*g)/y*.5);for(let S=0;S<M*y;S++){let _=f-x/2+(r?.36+S%3*.48:(S%M+.5)*x/M),b=p-m/2+(r?.36+Math.floor(S/3)*.48:(Math.floor(S/M)+.5)*m/y);h.push([_,d,b,w,w*(o?1.8:1.23),S*.73,.9+S%4*.09]),r&&(u===2||u===3)&&Fn(c,16749609,_-.05,d+.25,b-.04,.067)}}i.add(c.build()),pc(i,e,o?"flowers":"vegetables",n,o?hb:cb,h),i.userData.height=d+.5}function db(i,{color:e,shape:t}){let n=$n();for(let s of[-1,1]){for(let r of[-1,1])n.box(Ie(e,.62),.125,1.14,.125,s*.785,.57,r*1.135);for(let r=0;r<7;r++){let o=Ie(e,1+r%2*.22);n.box(o,.064,.117,2.22,s*.812,.104+r*.15,0),n.box(o,1.46,.117,.064,0,.104+r*.15,s*1.16)}}n.box(5256487,1.49,.76,2.14,0,.38,0);for(let s=0;s<52;s++){let r=s*2.4,o=Math.sqrt((s+.5)/52);Fn(n,[6897963,9462328,9673033,4995109][s%4],.59*Math.cos(r)*o,.97-.2*o,.91*Math.sin(r)*o,.19,.112)}i.add(n.build()),i.scale.set(t.width/1.7,1,t.depth/2.4),i.userData.height=1.14}function fb(i,e){i.cylinder(7555368,.11,1,0,.5,0,.062,6);for(let t=0;t<8;t++){let n=t*2.4;Fn(i,Ie(6657336,.78+.22*(t%4)),.41*Math.sin(n),.48+t*.065,.4*Math.cos(n),.58,.115)}for(let t of[-1,1])for(let n=0;n<5;n++)Fn(i,Ie(e,1+.16*(n%3)),.2*Math.sin(n*2),.61-n*.044,t*.81,.136,.037)}function pb(i,e,{shape:t,color:n}){let[[,s],[,r]]=t.commands,o=r[0]-s[0],a=r[2]-s[2],l=Math.hypot(o,a),c=(p,x)=>[s[0]+o*p,x,s[2]+a*p],h=$n(),d=[],u=Math.min(128,Math.max(1,Math.ceil(l/3)));for(let p=0;p<=u;p++)h.cylinder(9859922,.058,1.67,...c(p/u,.835),.052,8);for(let p of[.59,1.06,1.54])h.rod(5793121,c(0,p),c(1,p),.018);let f=Math.min(.19,l/(t.count-1)*.48);for(let p=0;p<t.count;p++)d.push([...c(p/(t.count-1),0),f,1.55,-Math.atan2(a,o),1-.07*(p%3)]);i.add(h.build()),pc(i,e,"vineBush",n,fb,d),i.userData.height=1.72}function mb(i,e){for(let t=0;t<6;t++){let n=t*Yo/6;Fn(i,Ie(e,1+t%3*.28),.42*Math.sin(n),.36,.42*Math.cos(n),.57,.37)}Fn(i,Ie(e,1.58),0,.59,0,.68,.47)}function gb(i,e,{shape:t,color:n}){let s=14,r=()=>(s=s*16807%2147483647)/2147483647,o=[];function a(l,c,h,d,u,f){for(let p=0;p<u;p++){let x=Math.floor(r()*6),m=l+h*p+r()*.28,g=c+d*p+r()*.28,v=Math.min(f*(.62+r()*.54),m,30-m,g,20-g);o.push([m-15,0,g-10,v,v*1.37,p*.76,.85+.11*x])}}a(.5,.56,.59,0,49,.62),a(.48,1.15,0,.55,22,.53),a(29.3,.7,0,.57,33,.48),a(15.7,19.28,.53,0,26,.51),a(6.37,19.23,.52,0,7,.59),a(7,1.42,.6,0,9,.46),a(20.5,1.7,.58,.09,13,.55),a(1.25,4.9,0,.5,7,.68),a(19.1,18.15,.55,0,4,.66),a(7.04,12.64,.56,0,6,.45),a(13.65,12.7,.53,0,6,.48),pc(i,e,"borderPlants",n,mb,o),i.scale.set(t.width/30,1,t.depth/20),i.userData.height=1.25}function xb(i,e,t){let n=!1,s=1/0;for(let r=0,o=i.length-1;r<i.length;o=r++){let[a,l]=i[o],[c,h]=i[r],d=c-a,u=h-l;l>t!=h>t&&e<a+(t-l)*d/u&&(n=!n);let f=Math.min(1,Math.max(0,((e-a)*d+(t-l)*u)/(d*d+u*u)));s=Math.min(s,(e-a-f*d)**2+(t-l-f*u)**2)}return n?Math.sqrt(s):0}function _b(i,e){i.cylinder(7227951,.088,.63,0,.315,0,.04,7);for(let t=0;t<8;t++){let n=t*Yo/8;Fn(i,Ie(e,1+t%3*.32),.44*Math.sin(n),.56+t%2*.1,.44*Math.cos(n),.55,.27)}Fn(i,Ie(e,1.71),0,.76,0,.73,.28)}function yb(i,e,t){let n=t(i);if(n.userData.invalidContour)return n;let s=new St;s.add(n),n.material.color.multiplyScalar(.68);let r=(i.forestRotation||0)*Math.PI/180,o=Math.cos(r),a=Math.sin(r),l=1/0,c=-1/0,h=1/0,d=-1/0,u=i.shape.points.map(([S,,_])=>{let b=S*o+_*a,R=_*o-S*a;return l=Math.min(l,b),c=Math.max(c,b),h=Math.min(h,R),d=Math.max(d,R),[b,R]});u[0][0]===u.at(-1)[0]&&u[0][1]===u.at(-1)[1]&&u.pop();let f=c-l,p=d-h,x=Math.max(.34,Math.min(2.25,Math.min(f,p)*.252),Math.max(f,p)/32,Math.sqrt(f*p/360)),m=Math.max(1,Math.round(f/x)),g=Math.max(1,Math.round(p/x)),v=[],M=913,y=()=>(M=M*16807%2147483647)/2147483647,w=0;for(let S=0;S<g;S++)for(let _=0;_<m;_++){let b=l+(_+.5+(y()-.5)*.35)*f/m,R=h+(S+.5+(y()-.5)*.35)*p/g,E=Math.min(xb(u,b,R)*.99,x*(.88+y()*.34),3.6);if(E<Math.min(.24,x*.24))continue;let U=E*(2.05+y()*1.05);v.push([b*o-R*a,0,b*a+R*o,E,U,y()*Yo-r,.73+y()*.52]),w=Math.max(w,U*1.05)}return pc(s,e,"forest",i.color,_b,v),s.userData.height=w,s}function um(i,e,t){if(i.kind==="orchard")return t(i);if(i.kind==="forest")return yb(i,e,t);let n=new St;return i.kind==="vine"?pb(n,e,i):(n.position.fromArray(i.bounds.center),i.kind==="borderPlants"?gb(n,e,i):i.kind==="compost"?db(n,i):ub(n,e,i)),n}var gc=fs(Br(),1),Eu=fs(mc(),1),xc={house:"#414d59",deck:"#ad824c",entry:"#e8dec9",stairs:"#d8c2a0",gazebo:"#d5a065",base:"#969fa0",greenhouse:"#9ed4cd",shed:"#789385",pergola:"#936036",carport:"#486a80",carportShed:"#486a80",grill:"#5d5147",firePit:"#b94f25",birdFeeder:"#815145",fountain:"#247d91",well:"#86633f",manhole:"#506460",septic:"#d9ded9",tree:"#638f38",shrub:"#518731",forest:"#356d41",orchard:"#e1eecf",borderPlants:"#327252",beds:"#668831",flower:"#da85a0",raised:"#946238",vine:"#775a94",compost:"#865735",path:"#d5c6b5",concrete:"#d8dbd9",parking:"#b3b6b7",pond:"#67afc2",dugout:"#65bbb5",pool:"#65b8d1",walk:"#e4d8c2",road:"#919ba1",parcel:"#41955e",area:"#69ae86",rect:"#77a3c8",circle:"#479eb1",line:"#33453c",redline:"#f20e16",text:"#253e33"},Mb=new Set(["circle","tree","shrub","firePit","fountain","well","manhole"]),bb=new Set(["line","redline","text","circle","rect","area"]),Sb=new Set(["path","parking","concrete","pool","pond","dugout"]),Ko=new Set(["borderPlants","flower","raised","beds","vine","compost","forest","orchard"]),wb=new Set([...Ko,"house","deck","entry","stairs","base","gazebo","greenhouse","pergola","shed","carport","carportShed","grill","firePit","birdFeeder","well","fountain","manhole","septic","tree","shrub"]),Au=new Set(["walk","road","line","redline","vine"]),Tb=[["m",[.25,0]],["c",[.25,.65],[.75,.35],[.75,1]]];function Zo(i,e,t,n){return{minX:i,minZ:e,maxX:t,maxZ:n,center:[(i+t)/2,0,(e+n)/2],width:t-i,depth:n-e}}function fm(i,e=0){let t=1/0,n=1/0,s=-1/0,r=-1/0;for(let[o,,a]of i)t=Math.min(t,o),s=Math.max(s,o),n=Math.min(n,a),r=Math.max(r,a);return Zo(t-e,n-e,s+e,r+e)}function Ab(i,e){let t=(o,a)=>Math.hypot(o[0]-a[0],o[1]-a[1]),n=i.map((o,a)=>{let l=i[a-1]||o,c=i[a+1]||o,h=Math.min(t(o,l)||1/0,t(o,c)||1/0)/(3*t(l,c));return Number.isFinite(h)?[(c[0]-l[0])*h,(c[1]-l[1])*h]:[0,0]}),s=(o,a)=>e(i[o].map((l,c)=>Number((l+a*n[o][c]).toFixed(5)))),r=[["m",e(i[0])]];for(let o=1;o<i.length;o++)r.push(["c",s(o-1,1),s(o,-1),e(i[o])]);return r}function dm(i,e){let t;i.points?i.smooth&&i.points.length>2&&(i.kind==="walk"||i.kind==="line")?t=Ab(i.points,e):t=i.points.map((a,l)=>[l?"l":"m",e(a)]):t=(i.curve||Tb).map(([a,...l])=>[a,...l.map(([c,h])=>e([i.x+c*i.w,i.y+h*i.h]))]);let n={line:.065,redline:.255,vine:.1}[i.kind]??i.weight,s=i.kind==="line"||i.kind==="redline",r={type:"stroke",commands:t,width:n,roundStart:i.kind==="walk"?i.roundStart??!!i.points:s,roundEnd:i.kind==="walk"?i.roundEnd??!!i.points:s};i.kind==="road"&&(r.markings=i.markings??!0),i.kind==="vine"&&(r.count=i.count);let o=i.kind==="vine"?.19:n/2+(i.kind==="walk"?.02:0);return{shape:r,bounds:fm(t.flatMap(a=>a.slice(1)),o)}}function Eb(i,e){let t=(i.rotation||0)*Math.PI/180,n=Math.cos(t),s=Math.sin(t);if(Au.has(i.kind)){if(i.points||!t)return dm(i,e);let p=i.x+i.w/2,x=i.y+i.h/2;return dm(i,([m,g])=>e([p+(m-p)*n-(g-x)*s,x+(m-p)*s+(g-x)*n]))}if(i.points){let p=i.points.map(e);return{shape:{type:"polygon",points:p},bounds:fm(p)}}let[r,,o]=e([i.x,i.y]),a=i.kind==="text"?"label":Mb.has(i.kind)?i.w===i.h?"circle":"ellipse":"rectangle",l={type:a,width:i.w,depth:i.h};if(i.kind==="house"&&(l.vertical=!!i.vertical),!t)return{shape:l,bounds:Zo(r,o,r+i.w,o+i.h)};l.rotation=i.rotation;let c=r+i.w/2,h=o+i.h/2,d=a==="rectangle"||a==="label"?(p,x)=>Math.abs(p)+Math.abs(x):Math.hypot,u=d(i.w*n,i.h*s)/2,f=d(i.w*s,i.h*n)/2;return{shape:l,bounds:Zo(c-u,h-f,c+u,h+f)}}function Rb(i,e){let{id:t,kind:n}=i;if(i.species!=null&&(typeof i.species!="string"||!Object.hasOwn(gc.default,i.species)||gc.default[i.species].kind!==n))throw new Error("Invalid species");if(n==="vine"&&(!Number.isInteger(i.count)||i.count<2||i.count>500||i.points?.length!==2))throw new Error("Invalid trellis");let s=i.paved&&["area","rect","circle"].includes(n),r=n==="walk"||n==="road"?"route":s||Sb.has(n)?"surface":bb.has(n)?"annotation":n==="parcel"?"outline":wb.has(n)?"model":null;if(!r)throw new Error("\u041D\u0435\u043C\u0430\u0454 \u043F\u0440\u0430\u0432\u0438\u043B\u0430 3D \u0434\u043B\u044F \u0442\u0438\u043F\u0443 "+n);let o=s&&!i.originalColor&&(!i.color||i.color===xc[n]),a=(n==="tree"||n==="shrub")&&i.variant?[null,"#8da949","#598e55","#8fa04d"][i.variant]:null,l=o?xc.path:i.color??gc.default[i.species]?.color??a??xc[n],c={id:t,kind:n,detail:r,color:l,...Eb(i,e)};i.heightM!==void 0&&(c.heightM=i.heightM);let h=Eu.default.profile(i);return h&&(c.shape.roof=h),i.species&&(c.species=i.species),n==="forest"&&i.rotation&&(c.forestRotation=i.rotation),i.variant!=null&&(c.variant=i.variant),i.paved&&(c.paved=!0),c}function Ru(i){let{w:e,h:t}=i,n=([u,f])=>[u-e/2,0,f-t/2],s=Zo(-e/2,-t/2,e/2,t/2),r=i.site&&Array.isArray(i.dimensions),o=i.north??(r?290.1:22.35),a=o*Math.PI/180,l=[Math.sin(a),0,-Math.cos(a)],c=[],h=s;for(let u of i.objects){if(u.heightM!==void 0&&(!["house","tree","shrub"].includes(u.kind)||!Number.isFinite(u.heightM)||u.heightM<=0))throw new Error("Invalid height");if(!Eu.default.valid(u))throw new Error("Invalid roof");if(u.hidden||u.kind==="lawn")continue;let f=Rb(u,n),p=f.bounds;if(!f.color||![p.minX,p.minZ,p.maxX,p.maxZ].every(Number.isFinite))throw new Error("\u041D\u0435\u0432\u0456\u0434\u043E\u043C\u0430 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0456\u044F \u043E\u0431\u2019\u0454\u043A\u0442\u0430 "+u.id);c.push(f),h=Zo(Math.min(h.minX,p.minX),Math.min(h.minZ,p.minZ),Math.max(h.maxX,p.maxX),Math.max(h.maxZ,p.maxZ))}let d={sheet:s,frame:h,north:o,northVector:l,objects:c};if(Array.isArray(i.heights)&&i.heights.length){let u=i.heights,f=u.length<=512&&u.every(p=>Array.isArray(p)&&p.length===3&&p.every(x=>Number.isFinite(x)&&Math.abs(x)<=1e4));d.survey={hasParcels:i.objects.some(p=>p.kind==="parcel"),points:f?u.map(([p,x,m])=>({x:p-e/2,y:x-t/2,z:m})):null}}return d}function Cu(i){let e=JSON.parse(i.replace(/^\uFEFF/,"")),t=a=>Number.isFinite(a)&&a>=.1&&a<=1e3,n=a=>Number.isFinite(a)&&Math.abs(a)<=1e4,s=a=>Array.isArray(a)&&a.length===2&&a.every(n);if(e?.version!==1||!t(e.w)||!t(e.h)||!Array.isArray(e.objects)||e.north!=null&&(!Number.isFinite(e.north)||e.north<0||e.north>=360))throw new Error("Invalid plan");let r=new Set;for(let a of e.objects)if(a?.kind!=="lawn"){if(typeof a?.id!="string"||!a.id||r.has(a.id)||a.rotation!=null&&(!Number.isFinite(a.rotation)||a.rotation<0||a.rotation>=360)||typeof a.kind!="string"||!Object.hasOwn(xc,a.kind)||a.color!=null&&(typeof a.color!="string"||!/^#[0-9a-f]{6}$/i.test(a.color)))throw new Error("Invalid object");if(r.add(a.id),(a.kind==="walk"||a.kind==="road")&&!t(a.weight))throw new Error("Invalid width");if(a.kind==="road"&&a.markings!=null&&typeof a.markings!="boolean")throw new Error("Invalid markings");if(a.kind==="walk"&&(a.points&&a.curve||[a.smooth,a.roundStart,a.roundEnd].some(l=>l!=null&&typeof l!="boolean")))throw new Error("Invalid walk");if(a.points!=null){if(!["area","concrete","path","parcel","forest","dugout"].includes(a.kind)&&!Au.has(a.kind)||!Array.isArray(a.points)||a.points.length<2||!a.points.every(s))throw new Error("Invalid points")}else{if(Au.has(a.kind)&&a.kind!=="walk"||["parcel","forest","dugout","area","concrete","path"].includes(a.kind)||!n(a.x)||!n(a.y)||!t(a.w)||!t(a.h))throw new Error("Invalid dimensions");if(a.kind==="walk"&&a.curve!=null&&(!Array.isArray(a.curve)||a.curve.length<2||a.curve[0]?.[0]!=="m"||!a.curve.every(l=>Array.isArray(l)&&["m","l","c"].includes(l[0])&&l.length===(l[0]==="c"?4:2)&&l.slice(1).every(s))))throw new Error("Invalid curve")}}return{data:{name:typeof e.name=="string"&&e.name.trim()||"\u041C\u043E\u044F \u0434\u0456\u043B\u044F\u043D\u043A\u0430",...Ru(e)},records:e.objects}}var pm=fs(mc(),1);var Jo=10993594,Dt=2304305,mn=3685956,Cb=11912142,Vt=3.02,wt=1.57,di=2.87,jo=4.51,Oi=[-1,1];function _c(i,e,t,n,s,r,o){let a=e===0,l=(h,d,u,f,p,x,m)=>{a?i.box(h,f,p,m,t+d,n+u,-wt-x):i.box(h,m,p,f,e*(Vt+x),n+u,t+d)};l(8426894,0,0,s+.072,r+.071,.008,.024),l(Dt,0,0,s,r,.028,.047);let c=-s/2+.035;for(let h=0;h<o.length;h++){let d=(s-.07)*o[h],u=c+d/2,f=[4609121,6846858,4215135,8688027][h%4];l(f,u,0,d-.064,r-.117,.055,.012),l(Ie(f,1.22),u,r*.32,d-.065,r*.18,.063,.005),l(Ie(f,.8),u,-r*.32,d-.065,r*.18,.063,.005),l(3291454,c+.01,0,.023,r-.02,.07,.018),c+=d}l(mn,0,-r/2,s+.096,.046,.072,.127)}function Pb(i,e){let t=(jo-di)/wt,n=Math.atan(t),s=1.81,r=t*s,o=Math.hypot(s,r),a=jo-r;for(let l of Oi){let c=l*s/2,h=jo-r/2;i.box(Dt,6.45,.088,o,0,h+.016,c,l*n),i.box(e,6.47,.049,o+.025,0,h+.079,c,l*n);for(let u=-17;u<=17;u++){let f=u*.182;i.box(Ie(e,1.19),.032,.036,o,f,h+.12,c,l*n),i.box(Ie(e,.83),.012,.014,o,f+.069,h+.113,c,l*n)}for(let u of Oi)i.box(mn,.044,.176,o+.068,u*3.23,h+.064,c,l*n);i.rod(Dt,[-3.24,a+.015,l*1.842],[3.24,a+.015,l*1.842],.059);for(let u=-5;u<=5;u++)i.rod(mn,[u*.58,a+.014,l*1.81],[u*.58,a+.014,l*1.887],.019);let d=-2.75;i.rod(Dt,[d,a,l*1.84],[d,a-.21,l*1.63],.043),i.rod(Dt,[d,a-.21,l*1.63],[d,.18,l*1.63],.043),i.rod(Dt,[d,.18,l*1.63],[d,.09,l*1.75],.043)}i.box(Ie(e,1.28),6.52,.079,.135,0,jo+.115,0)}function Ib(i,e){i.box(Dt,1.54,1.27,.047,-.03,.635,-wt-.018),i.box(2435882,.62,1.18,.054,.389,.59,-wt-.031),i.box(12830911,.87,1.18,.07,-.32,.59,-wt-.049),i.box(mn,.026,.19,.047,.01,.56,-wt-.096),i.box(Dt,.318,.401,.06,2.38,1.133,-wt-.02),i.box(6713463,.213,.143,.026,2.38,1.2,-wt-.056);for(let n of[-2.12,-.32,1.5])i.box(mn,.047,1.54,.047,n,.77,-2.33),i.box(Dt,.053,.078,.86,n,1.56,-1.953,-.13),i.beam(mn,[n,1.31,-2.33],[n,1.56,-2.065],.033);for(let n of[.35,.85])i.box(Dt,3.66,.04,.039,-.31,n,-2.33);i.box(Dt,3.91,.07,.885,-.31,1.605,-1.96,-.13),i.box(e,3.95,.033,.9,-.31,1.652,-1.96,-.13);for(let n=-10;n<=10;n++)i.box(Ie(e,1.32),.032,.029,.905,-.31+n*.19,1.677,-1.96,-.13)}function Lb(i){for(let n of Oi)i.box(Dt,.037,2.43,.037,1.04+n*.23,1.215,2.023+.127),i.box(Dt,.041,.047,.69,1.04+n*.23,2.15,wt+.334),i.beam(Dt,[1.04+n*.23,2.12,2.023+.11],[1.04+n*.23,2.52,wt],.029);i.box(Dt,.524,.047,.043,1.04,2.15,2.023+.127),i.rod(mn,[1.04,2.34,wt],[1.04,2.34,2.023],.09),i.cylinder(Cb,.087,2.92,1.04,3.572,2.023);for(let n=0;n<6;n++)i.cylinder(7899281,.099,.029,1.04,2.16+.547*n,2.023);i.box(Dt,.032,2.5,.032,1.04-.22,3.467,2.023+.08);for(let n of[2.48,3.62,4.7])i.beam(Dt,[1.04-.22,n,2.023+.08],[1.04,n,2.023],.025);i.cylinder(mn,.068,.106,1.04,5.048,2.023),i.cylinder(12766160,.145,.087,1.04,5.126,2.023,.018,16)}function Db(i,e,{type:t,height:n,rise:s}){let r=pm.default.defaultHeight,o=3.26,a=1.84,l=r*(1-s/n),c=Math.min(.135,l*.07),h=l-c;if(i.mapHeight(b=>b<=di?b*h/di:h+(b-di)*(r-h)/(r-di)),t==="flat"){let b=c*.38;i.box(e,2*o,c-b,2*a,0,h+(c-b)/2,0);for(let R of Oi)i.box(mn,2*o,b,.09,0,r-b/2,R*(a-.045)),i.box(mn,.09,b,2*a-.18,R*(o-.045),r-b/2,0);return}let d=t==="shed",u=t==="hip",f=d?[1]:Oi;if(u)i.box(Dt,2*o,c,2*a,0,l-c/2,0);else{i.box(Jo,2*Vt,c,2*wt,0,l-c/2,0);for(let b of f)i.box(Dt,2*o,c,.04,0,l-c/2,b*(a-.02))}let p=Math.min(.038,(r-l)*.09,c*.45),x=r-p,m=u?1.35:o,g=d?-a:0,v=[-o,l,a],M=[o,l,a],y=[-m,x,g],w=[m,x,g],S=b=>{i.panel(e,b),u||i.panel(Dt,b.map(([R,E,U])=>[R,E-c,U]).reverse())};S([v,M,w,y]),d||S([y,w,[o,l,-a],[-o,l,-a]]);for(let b of Oi)if(u)i.panel(Ie(e,.82),[[b*o,l,b*a],[b*o,l,-b*a],[b*m,x,0]]);else{let R=(x-l)*(a-wt)/(d?2*a:a),E=[[b*Vt,l,-wt],[b*Vt,d?x-R:l+R,-wt]];d||E.push([b*Vt,x,0]),E.push([b*Vt,l+R,wt],[b*Vt,l,wt]),i.panel(Jo,b===1?E:E.reverse());for(let U of f){let H=[b*o,l,U*a],N=[b*o,x,g],K=[H,[b*o,h,U*a],[b*o,x-c,g],N];i.panel(mn,b*U===1?K:K.reverse())}}if(d){let b=x-(x-l)*(a-wt)/(2*a);i.panel(Jo,[[Vt,l,-wt],[-Vt,l,-wt],[-Vt,b,-wt],[Vt,b,-wt]]),i.panel(mn,[[o,x-c,-a],[-o,x-c,-a],[-o,x,-a],[o,x,-a]])}let _=Ie(e,1.28);for(let b of f)for(let R=-17;R<=17;R++){let E=R*.182,U=u?Math.min(1,(o-Math.abs(E)-.02)/(o-m)):1,H=l+(x-l)*U,N=b*a+(g-b*a)*U;i.beam(_,[E,l,b*a],[E,H,N],.025,p)}if(u)for(let b of Oi){for(let R=-9;R<=9;R++){let E=R*.187,U=1-Math.abs(E)/a;i.beam(_,[b*o,l,E],[b*(o-U*(o-m)),l+(x-l)*U,E],.025,p)}for(let R of Oi)i.rod(mn,[b*o,l,R*a],[b*m,x,0],p*.8)}i.box(_,2*m,p,.11,0,r-p/2,d?-a+.055:0);for(let b of f)i.box(mn,2*o,.5*c,.064,0,l-c*.32,b*(a+.032)),i.rod(Dt,[-2.75,l-c*.48,b*1.865],[-2.75,l*.87,b*1.63],Math.min(.043,c*.29)),i.rod(Dt,[-2.75,l*.87,b*1.63],[-2.75,l*.05,b*1.63],.043)}function mm(i,e,{roof:t}={}){i.box(8687239,2*Vt,.095,2*wt,0,.0475,0),i.box(Jo,2*Vt,di-.095,2*wt,0,(di+.095)/2,0);for(let n of Oi)t||i.panel(Jo,[[n*Vt,di,-n*wt],[n*Vt,jo,0],[n*Vt,di,n*wt]]),i.box(mn,.054,.034,2*wt+.04,n*Vt,di-.057,0);_c(i,1,0,2.128,2.056,.814,[.2,.27,.27,.26]),(!t||t.type==="gable"&&t.rise/t.height>.14)&&_c(i,1,0,3.432,.986,.61,[.22,.56,.22]),_c(i,0,.03,2.173,3.076,.881,[.25,.24,.25,.26]),i.box(Dt,.059,1.99,1.037,-Vt-.024,1.47,-.51),i.box(4543325,.036,1.76,.84,-Vt-.067,1.47,-.51),i.box(12830396,.039,.166,.038,-Vt-.096,1.39,-.21),_c(i,-1,.704,1.95,1.074,1.027,[.48,.52]),t||Pb(i,e),Ib(i,e),Lb(i),t&&Db(i,e,t)}var fi=16773333,Pr=4015686,Fi=10708029,Nb=5669785,Bi=[-1,1];function gm(i,e,t,n,s,r,o=0){let a=t/2,l=n/2,c=s+r,h=[[-a,s,l],[a,s,l],[a,s,-l],[-a,s,-l]],d=[-o/2,c,0],u=[o/2,c,0],f=Ie(e,.65);i.box(f,t,.13,n,0,s-.065,0);for(let p=0;p<4;p++){let x=h[p],m=h[(p+1)%4],g=x[0]<0?d:u,v=[x,m,m[0]<0?d:u];o&&x[0]!==m[0]&&v.push(g),i.panel(p%2?Ie(e,.88):e,v),i.rod(f,x,g,.035)}o&&i.rod(f,d,u,.07)}function Ub(i,e,t,n,s,r){i.box(fi,s+.13,r+.13,.08,e,t,n),i.box(Pr,s,r,.09,e,t,n),i.box(Nb,s-.12,r-.12,.1,e,t,n),i.box(fi,.047,r,.12,e,t,n),i.box(fi,s,.047,.12,e,t+r*.18,n),i.box(fi,s+.24,.09,.22,e,t-r/2-.06,n)}function Ob(i,e){i.box(Ie(e,.6),4,.44,6,0,.22,0);for(let t=0;t<25;t++)i.box(Ie(e,1+.06*(t%3)),.149,.06,6,(t-12)*.16,.47,0);i.cylinder(Pr,.085,.66,0,.83,-1.97),i.cylinder(fi,.62,.08,0,1.2,-1.97);for(let t of Bi)for(let[n,s]of[[.83*t,0],[0,.73*t]])i.box(Fi,.42,.42,.42,n,.71,s-1.97),i.box(fi,.48,.08,.48,n,.96,s-1.97),i.box(Fi,n?.07:.48,.36,s?.07:.48,n+Math.sign(n)*.2,1.13,s-1.97+Math.sign(s)*.2);i.box(Fi,2.85,.28,.92,0,.64,1.43),i.box(15389360,2.85,.56,.16,0,1,1.06);for(let t of[-.9,0,.9])i.box(fi,.87,.15,.67,t,.85,1.5);i.box(Fi,2.25,.39,.54,0,.695,2.43),i.box(fi,2.27,.05,.55,0,.91,2.43)}function Fb(i,e){i.box(Ie(e,.67),1.55,.43,2.6,0,.215,0);for(let t=0;t<6;t++)i.box(e,1.55,.07,.424,0,.465,(t-2.5)*2.6/6)}function Bb(i,e){for(let t=0;t<5;t++){let n=(5-t)*.1;i.box(Ie(e,.65),1,n-.03,.2,0,(n-.03)/2,(t-2)*.2),i.box(e,1,.03,.2,0,n-.015,(t-2)*.2)}}function kb(i,e){i.box(8617072,3.1,.2,2.38,0,.1,0),i.box(15193267,3.1,2.13,2.38,0,1.265,0);for(let t=0;t<11;t++)i.box(13351065,3.12,.02,2.4,0,.28+t*.18,0);i.box(Pr,.95,1.97,.1,-.72,1.18,1.2),i.box(Fi,.82,1.89,.085,-.72,1.15,1.24),Ub(i,.62,1.43,1.19,.92,.89),gm(i,e,3.3,2.6,2.43,.96)}function zb(i,e){i.box(10384204,1.87,.18,3.97,0,.09,0);for(let t of Bi){for(let n of[-1.8,0,1.8])i.box(Fi,.12,2.3,.12,t*.79,1.27,n);for(let n of[.35,.98,2.32])i.box(Fi,.1,.09,3.7,t*.79,n,0);for(let n=0;n<16;n++)i.box(14460264,.055,.6,.055,t*.79,.66,(n-7.5)*.22);for(let n of Bi)i.beam(Fi,[t*.79,1.9,n*1.8],[t*.79,2.36,n*1.34],.085);i.box(Fi,1.64,.12,.14,0,2.31,t*1.8)}gm(i,e,1.9,4,2.46,1)}function Gb(i,e){for(let t of Bi){for(let n of Bi)i.box(Ie(e,.58),.24,.16,.24,t*1.82,.08,n*1.21),i.box(e,.17,2.38,.17,t*1.82,1.19,n*1.21),i.beam(e,[t*1.82,1.79,n*1.21],[t*1.28,2.33,n*1.21],.13);i.box(e,4,.23,.18,0,2.4,t*1.21)}for(let t=0;t<10;t++)i.box(Ie(e,1.16),.135,.18,3,(t-4.5)*.4,2.605,0)}function Vb(i,e){let t=Ie(e,.54);i.box(9213318,3.5,.15,2.5,0,.075,0);for(let n of Bi){i.box(7951667,3.2,.22,.66,0,.26,n*.76),i.panel(e,[[-1.7,.15,n*1.2],[1.7,.15,n*1.2],[1.7,1.74,n*1.2],[-1.7,1.74,n*1.2]],!0),i.panel(e,[[-1.7,1.74,n*1.2],[1.7,1.74,n*1.2],[1.7,2.45,0],[-1.7,2.45,0]],!0);for(let s of[.19,1.74])i.box(t,3.48,.065,.065,0,s,n*1.2);i.panel(e,[[n*1.7,.15,-1.2],[n*1.7,.15,1.2],[n*1.7,1.74,1.2],[n*1.7,2.45,0],[n*1.7,1.74,-1.2]],!0),i.box(t,.065,1.8,.065,1.72,1.04,n*.44)}for(let n=0;n<=6;n++){let s=(n-3)*3.4/6;for(let r of Bi)i.box(14938079,.058,1.6,.06,s,.95,r*1.2),i.beam(14938079,[s,1.74,r*1.2],[s,2.45,0],.06)}i.box(t,3.5,.09,.095,0,2.45,0),i.box(t,.065,.065,.94,1.72,1.94,0),i.box(Pr,.1,.055,.14,1.73,1.13,.31)}function xm(i,e,{z:t=0}){i.box(9210494,3.46,.15,2.29,0,.075,t),i.box(Ie(e,.55),3.38,2.18,2.22,0,1.23,t);for(let s=0;s<12;s++)i.box(12555629,3.4,.154,2.24,0,.25+s*.17,t);let n=Math.atan(.55);for(let s of Bi){i.box(Pr,3.6,.12,1.36,0,2.52,t+s*.59,s*n),i.box(e,3.6,.09,1.36,0,2.62,t+s*.59,s*n);for(let r=-5;r<=5;r++)i.box(Ie(e,1.3),.03,.04,1.32,r*.3,2.685,t+s*.59,s*n);i.panel(11173978,[[s*1.68,2.29,t+s*1.1],[s*1.68,2.29,t-s*1.1],[s*1.68,2.92,t]]),i.box(Ie(e,.85),.63,2,.085,s*.33,1.14,t+1.15),i.beam(Ie(e,1.4),[s*.6,.24,t+1.2],[s*.06,2.06,t+1.2],.047),i.box(fi,.04,.18,.05,s*.08,1.09,t+1.205)}i.box(Ie(e,.68),3.6,.1,.16,0,2.976,t)}function _m(i,e,{z:t=0}){let n=Ie(e,.55);i.box(12370877,3.6,.09,6,0,.045,t);for(let s of Bi){i.box(fi,.055,.009,5,1.23*s,.095,t+.2),i.box(Pr,.65,.12,.18,.76*s,.15,t-2.04),i.box(n,.15,.18,5.92,s*1.65,2.38,t);for(let r of[-2.7,0,2.7])i.box(n,.25,.21,.25,s*1.65,.185,t+r),i.box(e,.14,2.38,.14,s*1.65,1.28,t+r),i.beam(n,[s*1.65,1.97,t+r],[s*1.23,2.41,t+r],.09)}for(let s of[-2.7,0,2.7])i.box(e,3.6,.15,.16,0,2.47,t+s);for(let s=0;s<=9;s++)i.box(n,.044,.07,6,(s-4.5)*.394,2.58,t);i.panel(Ie(e,1.35),[[-1.8,2.61,t+3],[1.8,2.61,t+3],[1.8,2.61,t-3],[-1.8,2.61,t-3]],!0)}function Hb(i,e){xm(i,e,{z:-3}),_m(i,e,{z:1.2})}var ym={house:mm,deck:Ob,entry:Fb,stairs:Bb,base:kb,gazebo:zb,greenhouse:Vb,pergola:Gb,shed:xm,carport:_m,carportShed:Hb};var ki=10903860,os=3753033,vm=14207402,zi=[-1,1];function Wb(i,e){for(let t of zi){for(let n of zi)i.box(os,.038,.74,.038,t*.36,.37,n*.17);i.box(e,.025,.23,.445,t*.422,.81,0),i.box(e,.86,.23,.024,0,.81,t*.209),i.box(os,.04,.035,.33,t*.48,.88,0);for(let n of zi)i.box(os,.065,.024,.025,t*.45,.88,n*.155);for(let n=-4;n<=4;n++)i.box(2170916,.029,.025,.01,n*.085,.758,t*.222)}i.box(os,.76,.03,.38,0,.21,0),i.box(3154978,.83,.13,.43,0,.759,0);for(let t=0;t<18;t++)i.add(new $t(.061),[4931130,16747575,7161395,14502178][t%4],(t%6-2.5)*.127,.85,(Math.floor(t/6)-1)*.11);for(let t=-3;t<=3;t++){let n=t*.108;i.rod(14145485,[n,.936,-.245],[n,.936,.18],.009),i.box(ki,.032,.027,.12,n,.94,.19)}}function Pu(i,e,t,n,s,r){i.ring(e,.5,t,n,s);for(let o=0;o<r;o++){let a=o*2*Math.PI/r,l=c=>[c*Math.sin(a),n+s,c*Math.cos(a)];i.rod(Ie(e,.45),l(t+.005),l(.494),.005)}}function Xb(i,e){i.cylinder(Ie(e,.64),.485,.16,0,.08,0),Pu(i,e,.35,.16,.13,12),i.cylinder(3944749,.35,.04,0,.18,0);for(let t of zi)i.rod(ki,[-.24,.26+t*.03,t*.17],[.24,.26+t*.03,-t*.17],.055);for(let[t,n,s,r]of[[-.11,-.04,.27,15954727],[.05,-.07,.42,16748586],[.1,.07,.2,15225109],[0,.07,.28,16768103]])i.cylinder(r,.087,s,t,.31+s/2,n,.008,6)}function qb(i,e){i.cylinder(8409390,.052,1.42,0,.71,0),i.box(ki,.54,.036,.49,0,1.42,0);for(let t of zi){i.box(ki,.54,.046,.025,0,1.456,t*.23),i.box(ki,.025,.046,.47,t*.255,1.456,0);for(let n of zi)i.box(ki,.032,.28,.032,t*.22,1.55,n*.119-.065);i.box(e,.6,.034,.235,0,1.727,t*.096-.063,t*.58)}for(let t=0;t<15;t++)i.add(new $t(.016),t%2?15910006:16772528,(t%8-3.5)*.054,1.453,.115+.05*Math.floor(t/8))}function Yb(i,e){for(let t=0;t<4;t++){i.ring(Ie(e,t%2?1:.87),.46,.34,t*.16,.152);for(let n=0;n<12;n++){let s=(n+t*.5)*Math.PI/6;i.rod(Ie(e,.42),[.458*Math.sin(s),t*.16,.458*Math.cos(s)],[.458*Math.sin(s),t*.16+.152,.458*Math.cos(s)],.006)}}Pu(i,e,.338,.64,.13,12),i.cylinder(2848900,.34,.04,0,.24,0);for(let t of zi)i.box(ki,.09,.85,.113,t*.394,1.18,0);i.rod(ki,[-.45,1.4,0],[.45,1.4,0],.065),i.rod(15586455,[-.084,1.4,0],[.084,1.4,0],.084),i.rod(13409378,[0,1.4,.077],[0,.26,.077],.012),i.rod(os,[.45,1.4,0],[.45,1.25,.126],.016),i.rod(ki,[.45,1.25,.126],[.35,1.25,.126],.025)}function Zb(i,e){i.cylinder(11512470,.46,.12,0,.06,0,.49,48),Pu(i,vm,.415,.12,.13,16),i.cylinder(e,.416,.074,0,.156,0,.416,48),i.cylinder(vm,.125,.204,0,.295,0,.082),i.cylinder(e,.099,.05,0,.408,0),i.cylinder(14876671,.028,.19,0,.52,0,.012);for(let t=0;t<8;t++){let n=t*Math.PI/4,s=a=>{let l=.035+.27*a;return[l*Math.sin(n),.435-.245*a+.79*a*(1-a),l*Math.cos(n)]};for(let a=0;a<10;a++)i.rod(12777215,s(a/10),s((a+1)/10),.009);let[r,,o]=s(1);i.add(new yo(.046,.005,5,16).rotateX(Math.PI/2),14875647,r,.196,o)}}function Kb(i,e){i.cylinder(Ie(e,.5),.5,.057,0,.0285,0,.5,48),i.ring(e,.48,.414,.057,.017),i.cylinder(e,.39,.017,0,.065,0,.39,48);for(let t=-2;t<=2;t++){let n=t*.096,s=2*Math.sqrt(.323**2-n*n);i.add(new yn(s,.017,.034).translate(0,.08,n).rotateY(Math.PI/4),Ie(e,1.4))}for(let t of zi)i.box(os,.085,.01,.027,0,.076,t*.302)}function jb(i,e,{width:t,depth:n}){let s=Math.min(n*.43,t/11);i.box(e,t,.065,n,0,.0325,0);for(let r=-2;r<=2;r++){let o=r*t/5;i.cylinder(os,s,.038,o,.084,0),i.cylinder(15657690,s*.91,.024,o,.115,0);for(let a of zi)i.add(new yn(s*1.47,.014,s*.07).rotateY(a*Math.PI/4),os,o,.132,0)}}var Mm={grill:Wb,firePit:Xb,birdFeeder:qb,well:Yb,fountain:Zb,manhole:Kb,septic:jb};var $o=Rt,Qo=class i extends Nn{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,n,s){let r=this,o=new es(r.manager);o.setPriority(r.priority),o.setCache(r.cache),o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this;function n(P,C){if(P.nodeType!==1||(C=x(P,C),C.display==="none"))return;P.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let L=w(P),F=!1,ae=null;switch(P.nodeName){case"path":P.hasAttribute("d")&&(ae=s(P));break;case"rect":ae=l(P);break;case"polygon":ae=c(P);break;case"polyline":ae=h(P);break;case"circle":ae=d(P);break;case"ellipse":ae=u(P);break;case"line":ae=f(P);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":F=!0;break;case"use":let G=(P.getAttributeNS("http://www.w3.org/1999/xlink","href")||P.getAttribute("href")||"").substring(1),V=P.viewportElement.getElementById(G);V?n(V,C):console.warn("SVGLoader: 'use node' references non-existent node id: "+G);break;default:}if(ae){bm.test(C.fill)&&(C.fill=C.color),bm.test(C.stroke)&&(C.stroke=C.color),C.fill!==void 0&&C.fill!=="none"&&!C.fill.startsWith("url")&&ae.color.setStyle(C.fill,$o),b(ae,Me),$.push(ae);let O=Object.assign({},C);O.strokeWidth=C.strokeWidth*N(Me),ae.userData={node:P,style:O,transform:Me.clone(),gradients:B}}let se=P.childNodes;for(let O=0;O<se.length;O++){let G=se[O];F||G.nodeName!=="symbol"&&n(G,C)}L&&(Z.pop(),Z.length>0?Me.copy(Z[Z.length-1]):Me.identity())}function s(P){let C=new Zn,L=new oe,F=new oe,ae=new oe,se=!1,O=P.getAttribute("d");if(O===""||O==="none")return null;let G=O.match(/[a-df-z][^a-df-z]*/ig);for(let V=0,j=G.length;V<j;V++){let J=G[V],le=J.charAt(0),de=J.slice(1).trim();se===!0&&(le!=="M"&&le!=="m"&&le!=="Z"&&le!=="z"&&C.moveTo(ae.x,ae.y),se=!1);let q;switch(le){case"M":q=g(de);for(let X=0,ge=q.length;X<ge;X+=2)L.x=q[X+0],L.y=q[X+1],F.x=L.x,F.y=L.y,X===0?C.moveTo(L.x,L.y):C.lineTo(L.x,L.y),X===0&&ae.copy(L);break;case"H":q=g(de);for(let X=0,ge=q.length;X<ge;X++)L.x=q[X],F.x=L.x,F.y=L.y,C.lineTo(L.x,L.y);break;case"V":q=g(de);for(let X=0,ge=q.length;X<ge;X++)L.y=q[X],F.x=L.x,F.y=L.y,C.lineTo(L.x,L.y);break;case"L":q=g(de);for(let X=0,ge=q.length;X<ge;X+=2)L.x=q[X+0],L.y=q[X+1],F.x=L.x,F.y=L.y,C.lineTo(L.x,L.y);break;case"C":q=g(de);for(let X=0,ge=q.length;X<ge;X+=6)C.bezierCurveTo(q[X+0],q[X+1],q[X+2],q[X+3],q[X+4],q[X+5]),F.x=q[X+2],F.y=q[X+3],L.x=q[X+4],L.y=q[X+5];break;case"S":q=g(de);for(let X=0,ge=q.length;X<ge;X+=4)C.bezierCurveTo(m(L.x,F.x),m(L.y,F.y),q[X+0],q[X+1],q[X+2],q[X+3]),F.x=q[X+0],F.y=q[X+1],L.x=q[X+2],L.y=q[X+3];break;case"Q":q=g(de);for(let X=0,ge=q.length;X<ge;X+=4)C.quadraticCurveTo(q[X+0],q[X+1],q[X+2],q[X+3]),F.x=q[X+0],F.y=q[X+1],L.x=q[X+2],L.y=q[X+3];break;case"T":q=g(de);for(let X=0,ge=q.length;X<ge;X+=2){let W=m(L.x,F.x),nt=m(L.y,F.y);C.quadraticCurveTo(W,nt,q[X+0],q[X+1]),F.x=W,F.y=nt,L.x=q[X+0],L.y=q[X+1]}break;case"A":q=g(de,[3,4],7);for(let X=0,ge=q.length;X<ge;X+=7){if(q[X+5]==L.x&&q[X+6]==L.y)continue;let W=L.clone();L.x=q[X+5],L.y=q[X+6],F.x=L.x,F.y=L.y,o(C,q[X],q[X+1],q[X+2],q[X+3],q[X+4],W,L)}break;case"m":q=g(de);for(let X=0,ge=q.length;X<ge;X+=2)L.x+=q[X+0],L.y+=q[X+1],F.x=L.x,F.y=L.y,X===0?C.moveTo(L.x,L.y):C.lineTo(L.x,L.y),X===0&&ae.copy(L);break;case"h":q=g(de);for(let X=0,ge=q.length;X<ge;X++)L.x+=q[X],F.x=L.x,F.y=L.y,C.lineTo(L.x,L.y);break;case"v":q=g(de);for(let X=0,ge=q.length;X<ge;X++)L.y+=q[X],F.x=L.x,F.y=L.y,C.lineTo(L.x,L.y);break;case"l":q=g(de);for(let X=0,ge=q.length;X<ge;X+=2)L.x+=q[X+0],L.y+=q[X+1],F.x=L.x,F.y=L.y,C.lineTo(L.x,L.y);break;case"c":q=g(de);for(let X=0,ge=q.length;X<ge;X+=6)C.bezierCurveTo(L.x+q[X+0],L.y+q[X+1],L.x+q[X+2],L.y+q[X+3],L.x+q[X+4],L.y+q[X+5]),F.x=L.x+q[X+2],F.y=L.y+q[X+3],L.x+=q[X+4],L.y+=q[X+5];break;case"s":q=g(de);for(let X=0,ge=q.length;X<ge;X+=4)C.bezierCurveTo(m(L.x,F.x),m(L.y,F.y),L.x+q[X+0],L.y+q[X+1],L.x+q[X+2],L.y+q[X+3]),F.x=L.x+q[X+0],F.y=L.y+q[X+1],L.x+=q[X+2],L.y+=q[X+3];break;case"q":q=g(de);for(let X=0,ge=q.length;X<ge;X+=4)C.quadraticCurveTo(L.x+q[X+0],L.y+q[X+1],L.x+q[X+2],L.y+q[X+3]),F.x=L.x+q[X+0],F.y=L.y+q[X+1],L.x+=q[X+2],L.y+=q[X+3];break;case"t":q=g(de);for(let X=0,ge=q.length;X<ge;X+=2){let W=m(L.x,F.x),nt=m(L.y,F.y);C.quadraticCurveTo(W,nt,L.x+q[X+0],L.y+q[X+1]),F.x=W,F.y=nt,L.x=L.x+q[X+0],L.y=L.y+q[X+1]}break;case"a":q=g(de,[3,4],7);for(let X=0,ge=q.length;X<ge;X+=7){if(q[X+5]==0&&q[X+6]==0)continue;let W=L.clone();L.x+=q[X+5],L.y+=q[X+6],F.x=L.x,F.y=L.y,o(C,q[X],q[X+1],q[X+2],q[X+3],q[X+4],W,L)}break;case"Z":case"z":C.currentPath.autoClose=!0,C.currentPath.curves.length>0&&(L.copy(ae),C.currentPath.currentPoint.copy(L),se=!0);break;default:console.warn(J)}}return C}function r(P){if(!(!P.sheet||!P.sheet.cssRules||!P.sheet.cssRules.length))for(let C=0;C<P.sheet.cssRules.length;C++){let L=P.sheet.cssRules[C];if(L.type!==1)continue;let F=L.selectorText.split(/,/gm).filter(Boolean).map(se=>se.trim()),ae={};for(let se=0;se<L.style.length;se++){let O=L.style[se];ae[O]=L.style.getPropertyValue(O)}for(let se=0;se<F.length;se++)ne.set(F[se],Object.assign(ne.get(F[se])||{},ae))}}function o(P,C,L,F,ae,se,O,G){if(C==0||L==0){P.lineTo(G.x,G.y);return}F=F*Math.PI/180,C=Math.abs(C),L=Math.abs(L);let V=(O.x-G.x)/2,j=(O.y-G.y)/2,J=Math.cos(F)*V+Math.sin(F)*j,le=-Math.sin(F)*V+Math.cos(F)*j,de=C*C,q=L*L,X=J*J,ge=le*le,W=X/de+ge/q;if(W>1){let Q=Math.sqrt(W);C=Q*C,L=Q*L,de=C*C,q=L*L}let nt=de*ge+q*X,et=(de*q-nt)/nt,lt=Math.sqrt(Math.max(0,et));ae===se&&(lt=-lt);let _e=lt*C*le/L,xt=-lt*L*J/C,qe=Math.cos(F)*_e-Math.sin(F)*xt+(O.x+G.x)/2,je=Math.sin(F)*_e+Math.cos(F)*xt+(O.y+G.y)/2,I=a(1,0,(J-_e)/C,(le-xt)/L),T=a((J-_e)/C,(le-xt)/L,(-J-_e)/C,(-le-xt)/L)%(Math.PI*2);P.currentPath.absellipse(qe,je,C,L,I,I+T,se===0,F)}function a(P,C,L,F){let ae=P*L+C*F,se=Math.sqrt(P*P+C*C)*Math.sqrt(L*L+F*F),O=Math.acos(Math.max(-1,Math.min(1,ae/se)));return P*F-C*L<0&&(O=-O),O}function l(P){let C=y(P.getAttribute("x")||0),L=y(P.getAttribute("y")||0),F=y(P.getAttribute("width")),ae=y(P.getAttribute("height")),se=Math.min(y(P.getAttribute("rx")||P.getAttribute("ry")||0),F/2),O=Math.min(y(P.getAttribute("ry")||P.getAttribute("rx")||0),ae/2);if(F<=0||ae<=0)return null;let G=1-.551915024494,V=new Zn;return V.moveTo(C+se,L),V.lineTo(C+F-se,L),(se!==0||O!==0)&&V.bezierCurveTo(C+F-se*G,L,C+F,L+O*G,C+F,L+O),V.lineTo(C+F,L+ae-O),(se!==0||O!==0)&&V.bezierCurveTo(C+F,L+ae-O*G,C+F-se*G,L+ae,C+F-se,L+ae),V.lineTo(C+se,L+ae),(se!==0||O!==0)&&V.bezierCurveTo(C+se*G,L+ae,C,L+ae-O*G,C,L+ae-O),V.lineTo(C,L+O),(se!==0||O!==0)&&V.bezierCurveTo(C,L+O*G,C+se*G,L,C+se,L),V}function c(P){function C(se,O,G){let V=y(O),j=y(G);ae===0?F.moveTo(V,j):F.lineTo(V,j),ae++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,F=new Zn,ae=0;return P.getAttribute("points").replace(L,C),F.currentPath.autoClose=!0,F}function h(P){function C(se,O,G){let V=y(O),j=y(G);ae===0?F.moveTo(V,j):F.lineTo(V,j),ae++}let L=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,F=new Zn,ae=0;return P.getAttribute("points").replace(L,C),F.currentPath.autoClose=!1,F}function d(P){let C=y(P.getAttribute("cx")||0),L=y(P.getAttribute("cy")||0),F=y(P.getAttribute("r")||0);if(F===0)return null;let ae=new vn;ae.absarc(C,L,F,0,Math.PI*2);let se=new Zn;return se.subPaths.push(ae),se}function u(P){let C=y(P.getAttribute("cx")||0),L=y(P.getAttribute("cy")||0),F=y(P.getAttribute("rx")||0),ae=y(P.getAttribute("ry")||0);if(F===0||ae===0)return null;let se=new vn;se.absellipse(C,L,F,ae,0,Math.PI*2);let O=new Zn;return O.subPaths.push(se),O}function f(P){let C=y(P.getAttribute("x1")||0),L=y(P.getAttribute("y1")||0),F=y(P.getAttribute("x2")||0),ae=y(P.getAttribute("y2")||0),se=new Zn;return se.moveTo(C,L),se.lineTo(F,ae),se.currentPath.autoClose=!1,se}function p(P){let C="http://www.w3.org/1999/xlink",L=P.querySelectorAll("linearGradient, radialGradient"),F=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],ae=new Map;for(let O of L){let G=O.getAttribute("id");if(!G)continue;let V={type:O.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},j=O.getAttributeNS(C,"href")||O.getAttribute("href")||"";j.startsWith("#")&&(V.href=j.substring(1));for(let le of F)O.hasAttribute(le)&&(V.attrs[le]=O.getAttribute(le));let J=O.querySelectorAll("stop");if(J.length>0){V.stops=[];for(let le of J){let de=le.getAttribute("stop-color");!de&&le.style&&(de=le.style["stop-color"]),de||(de="#000");let q=le.getAttribute("stop-opacity");(q===null||q==="")&&le.style&&(q=le.style["stop-opacity"]),q=q===null||q===""||q===void 0?1:Math.max(0,Math.min(1,parseFloat(q)));let X=le.getAttribute("offset")||"0",ge=Math.max(0,Math.min(1,parseFloat(X)/(X.trim().endsWith("%")?100:1)));V.stops.push({offset:ge,color:de,opacity:q})}}ae.set(G,V)}function se(O,G){let V=ae.get(O);if(!V||G.has(O))return V;if(G.add(O),V.href&&ae.has(V.href)){let j=se(V.href,G);if(j){V.stops||(V.stops=j.stops);for(let J in j.attrs)J in V.attrs||(V.attrs[J]=j.attrs[J])}}return V}for(let O of ae.keys())se(O,new Set);for(let[O,G]of ae){let le=function(de){return typeof de!="string"?0:de.endsWith("%")?parseFloat(de)/100:y(de)},V=G.attrs,j=V.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",J={type:G.type,gradientUnits:j,spreadMethod:V.spreadMethod==="reflect"||V.spreadMethod==="repeat"?V.spreadMethod:"pad",gradientTransform:null,stops:(G.stops||[]).slice().sort((de,q)=>de.offset-q.offset)};if(V.gradientTransform&&(J.gradientTransform=new Xe,_(V.gradientTransform,J.gradientTransform)),G.type==="linearGradient")J.x1=V.x1!==void 0?le(V.x1):0,J.y1=V.y1!==void 0?le(V.y1):0,J.x2=V.x2!==void 0?le(V.x2):j==="objectBoundingBox"?1:0,J.y2=V.y2!==void 0?le(V.y2):0;else{let de=j==="objectBoundingBox"?.5:0,q=j==="objectBoundingBox"?.5:0;J.cx=V.cx!==void 0?le(V.cx):de,J.cy=V.cy!==void 0?le(V.cy):de,J.r=V.r!==void 0?le(V.r):q,J.fx=V.fx!==void 0?le(V.fx):J.cx,J.fy=V.fy!==void 0?le(V.fy):J.cy}B[O]=J}}function x(P,C){C=Object.assign({},C);let L={};if(P.hasAttribute("class")){let O=P.getAttribute("class").split(/\s/).filter(Boolean).map(G=>G.trim());for(let G=0;G<O.length;G++)L=Object.assign(L,ne.get("."+O[G]))}P.hasAttribute("id")&&(L=Object.assign(L,ne.get("#"+P.getAttribute("id"))));function F(O,G,V){V===void 0&&(V=function(J){return J}),P.hasAttribute(O)&&(C[G]=V(P.getAttribute(O))),L[O]&&(C[G]=V(L[O])),P.style&&P.style[O]!==""&&(C[G]=V(P.style[O]))}function ae(O){return Math.max(0,Math.min(1,y(O)))}function se(O){return Math.max(0,y(O))}return F("color","color"),F("fill","fill"),F("fill-opacity","fillOpacity",ae),F("fill-rule","fillRule"),F("opacity","opacity",ae),F("stroke","stroke"),F("stroke-opacity","strokeOpacity",ae),F("stroke-width","strokeWidth",se),F("stroke-linejoin","strokeLineJoin"),F("stroke-linecap","strokeLineCap"),F("stroke-miterlimit","strokeMiterLimit",se),F("visibility","visibility"),F("display","display"),C}function m(P,C){return P-(C-P)}function g(P,C,L){if(typeof P!="string")throw new TypeError("Invalid input: "+typeof P);let F={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ae=0,se=1,O=2,G=3,V=ae,j=!0,J="",le="",de=[];function q(nt,et,lt){let _e=new SyntaxError('Unexpected character "'+nt+'" at index '+et+".");throw _e.partial=lt,_e}function X(){J!==""&&(le===""?de.push(Number(J)):de.push(Number(J)*Math.pow(10,Number(le)))),J="",le=""}let ge,W=P.length;for(let nt=0;nt<W;nt++){if(ge=P[nt],Array.isArray(C)&&C.includes(de.length%L)&&F.FLAGS.test(ge)){V=se,J=ge,X();continue}if(V===ae){if(F.WHITESPACE.test(ge))continue;if(F.DIGIT.test(ge)||F.SIGN.test(ge)){V=se,J=ge;continue}if(F.POINT.test(ge)){V=O,J=ge;continue}F.COMMA.test(ge)&&(j&&q(ge,nt,de),j=!0)}if(V===se){if(F.DIGIT.test(ge)){J+=ge;continue}if(F.POINT.test(ge)){J+=ge,V=O;continue}if(F.EXP.test(ge)){V=G;continue}F.SIGN.test(ge)&&J.length===1&&F.SIGN.test(J[0])&&q(ge,nt,de)}if(V===O){if(F.DIGIT.test(ge)){J+=ge;continue}if(F.EXP.test(ge)){V=G;continue}F.POINT.test(ge)&&J[J.length-1]==="."&&q(ge,nt,de)}if(V===G){if(F.DIGIT.test(ge)){le+=ge;continue}if(F.SIGN.test(ge)){if(le===""){le+=ge;continue}le.length===1&&F.SIGN.test(le)&&q(ge,nt,de)}}F.WHITESPACE.test(ge)?(X(),V=ae,j=!1):F.COMMA.test(ge)?(X(),V=ae,j=!0):F.SIGN.test(ge)?(X(),V=se,J=ge):F.POINT.test(ge)?(X(),V=O,J=ge):q(ge,nt,de)}return X(),de}let v=["mm","cm","in","pt","pc","px"],M={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function y(P){let C="px";if(typeof P=="string"||P instanceof String)for(let F=0,ae=v.length;F<ae;F++){let se=v[F];if(P.endsWith(se)){C=se,P=P.substring(0,P.length-se.length);break}}let L;return C==="px"&&t.defaultUnit!=="px"?L=M.in[t.defaultUnit]/t.defaultDPI:(L=M[C][t.defaultUnit],L<0&&(L=M[C].in*t.defaultDPI)),L*parseFloat(P)}function w(P){if(!(P.hasAttribute("transform")||P.nodeName==="use"&&(P.hasAttribute("x")||P.hasAttribute("y"))))return null;let C=S(P);return Z.length>0&&C.premultiply(Z[Z.length-1]),Me.copy(C),Z.push(C),C}function S(P){let C=new Xe;if(P.nodeName==="use"&&(P.hasAttribute("x")||P.hasAttribute("y"))){let L=y(P.getAttribute("x")||0),F=y(P.getAttribute("y")||0);C.makeTranslation(L,F)}return P.hasAttribute("transform")&&_(P.getAttribute("transform"),C),C}function _(P,C){let L=z,F=P.split(")");for(let ae=F.length-1;ae>=0;ae--){let se=F[ae].trim();if(se==="")continue;let O=se.indexOf("("),G=se.length;if(O>0&&O<G){let V=se.slice(ae>0&&se[0]===","?1:0,O).trim(),j=g(se.slice(O+1));switch(L.identity(),V){case"translate":if(j.length>=1){let J=j[0],le=0;j.length>=2&&(le=j[1]),L.makeTranslation(J,le)}break;case"rotate":if(j.length>=1){let J=0,le=0,de=0;J=j[0]*Math.PI/180,j.length>=3&&(le=j[1],de=j[2]),ie.makeTranslation(-le,-de),ue.makeRotation(J),be.multiplyMatrices(ue,ie),ie.makeTranslation(le,de),L.multiplyMatrices(ie,be)}break;case"scale":if(j.length>=1){let J=j[0],le=J;j.length>=2&&(le=j[1]),L.makeScale(J,le)}break;case"skewX":j.length===1&&L.set(1,Math.tan(j[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":j.length===1&&L.set(1,0,0,Math.tan(j[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":j.length===6&&L.set(j[0],j[2],j[4],j[1],j[3],j[5],0,0,1);break}C.premultiply(L)}}return C}function b(P,C){function L(O){ce.set(O.x,O.y,1).applyMatrix3(C),O.set(ce.x,ce.y)}function F(O){let G=O.xRadius,V=O.yRadius,j=Math.cos(O.aRotation),J=Math.sin(O.aRotation),le=new D(G*j,G*J,0),de=new D(-V*J,V*j,0),q=le.applyMatrix3(C),X=de.applyMatrix3(C),ge=z.set(q.x,X.x,0,q.y,X.y,0,0,0,1),W=ie.copy(ge).invert(),lt=ue.copy(W).transpose().multiply(W).elements,_e=K(lt[0],lt[1],lt[4]),xt=Math.sqrt(_e.rt1),qe=Math.sqrt(_e.rt2);if(O.xRadius=1/xt,O.yRadius=1/qe,O.aRotation=Math.atan2(_e.sn,_e.cs),!((O.aEndAngle-O.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let I=ie.set(xt,0,0,0,qe,0,0,0,1),T=ue.set(_e.cs,_e.sn,0,-_e.sn,_e.cs,0,0,0,1),Q=I.multiply(T).multiply(ge),xe=me=>{let{x:we,y:Te}=new D(Math.cos(me),Math.sin(me),0).applyMatrix3(Q);return Math.atan2(Te,we)};O.aStartAngle=xe(O.aStartAngle),O.aEndAngle=xe(O.aEndAngle),R(C)&&(O.aClockwise=!O.aClockwise)}}function ae(O){let G=U(C),V=H(C);O.xRadius*=G,O.yRadius*=V;let j=G>Number.EPSILON?Math.atan2(C.elements[1],C.elements[0]):Math.atan2(-C.elements[3],C.elements[4]);O.aRotation+=j,R(C)&&(O.aStartAngle*=-1,O.aEndAngle*=-1,O.aClockwise=!O.aClockwise)}let se=P.subPaths;for(let O=0,G=se.length;O<G;O++){let j=se[O].curves;for(let J=0;J<j.length;J++){let le=j[J];le.isLineCurve?(L(le.v1),L(le.v2)):le.isCubicBezierCurve?(L(le.v0),L(le.v1),L(le.v2),L(le.v3)):le.isQuadraticBezierCurve?(L(le.v0),L(le.v1),L(le.v2)):le.isEllipseCurve&&(We.set(le.aX,le.aY),L(We),le.aX=We.x,le.aY=We.y,E(C)?F(le):ae(le))}}}function R(P){let C=P.elements;return C[0]*C[4]-C[1]*C[3]<0}function E(P){let C=P.elements,L=C[0]*C[3]+C[1]*C[4];if(L===0)return!1;let F=U(P),ae=H(P);return Math.abs(L/(F*ae))>Number.EPSILON}function U(P){let C=P.elements;return Math.sqrt(C[0]*C[0]+C[1]*C[1])}function H(P){let C=P.elements;return Math.sqrt(C[3]*C[3]+C[4]*C[4])}function N(P){let C=P.elements,L=C[0]*C[4]-C[1]*C[3];return Math.sqrt(Math.abs(L))}function K(P,C,L){let F,ae,se,O,G,V=P+L,j=P-L,J=Math.sqrt(j*j+4*C*C);return V>0?(F=.5*(V+J),G=1/F,ae=P*G*L-C*G*C):V<0?ae=.5*(V-J):(F=.5*J,ae=-.5*J),j>0?se=j+J:se=j-J,Math.abs(se)>2*Math.abs(C)?(G=-2*C/se,O=1/Math.sqrt(1+G*G),se=G*O):Math.abs(C)===0?(se=1,O=0):(G=-.5*se/C,se=1/Math.sqrt(1+G*G),O=G*se),j>0&&(G=se,se=-O,O=G),{rt1:F,rt2:ae,cs:se,sn:O}}let $=[],ne=new Map,B=Object.create(null),Z=[],z=new Xe,ie=new Xe,ue=new Xe,be=new Xe,We=new oe,ce=new D,Me=new Xe,Pe=new DOMParser().parseFromString(e,"image/svg+xml");return p(Pe),Pe.querySelectorAll("style").forEach(r),n(Pe.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:$,gradients:B,xml:Pe.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let n=e.color,s=null,r=Sm.exec(t.fill);if(r){let a=e.userData.gradients&&e.userData.gradients[r[1]];s=Jb(a,e)}let o=new Gt({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:Ft,depthWrite:!1});return s!==null?o.map=s:o.color=n,o}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(Sm.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new Gt({color:new He().setStyle(t.stroke,$o),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:Ft,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,n,s,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(e,t,n,s){let r=[],o=[],a=[];if(i.pointsToStrokeWithBuffers(e,t,n,s,r,o,a)===0)return null;let l=new ht;return l.setAttribute("position",new Ze(r,3)),l.setAttribute("normal",new Ze(o,3)),l.setAttribute("uv",new Ze(a,2)),l}static pointsToStrokeWithBuffers(e,t,n,s,r,o,a,l){let c=new oe,h=new oe,d=new oe,u=new oe,f=new oe,p=new oe,x=new oe,m=new oe,g=new oe,v=new oe,M=new oe,y=new oe,w=new oe,S=new oe,_=new oe,b=new oe,R=new oe;n=n!==void 0?n:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,e=O(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<s)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new oe(e[0].x+s,e[0].y)]);let U=e.length;if(U<2)return 0;let H=e[0].equals(e[U-1]),N,K=e[0],$,ne=t.strokeWidth/2,B=1/(U-1),Z=0,z,ie,ue,be,We=!1,ce=0,Me=l*3,Pe=l*2;Fe(e[0],e[1],c).multiplyScalar(ne),m.copy(e[0]).sub(c),g.copy(e[0]).add(c),v.copy(m),M.copy(g);for(let G=1;G<U;G++){N=e[G],G===U-1?H?$=e[1]:$=void 0:$=e[G+1];let V=c;if(Fe(K,N,V),d.copy(V).multiplyScalar(ne),y.copy(N).sub(d),w.copy(N).add(d),z=Z+B,ie=!1,$!==void 0){Fe(N,$,h),d.copy(h).multiplyScalar(ne),S.copy(N).sub(d),_.copy(N).add(d),ue=!0,d.subVectors($,K),V.dot(d)<0&&(ue=!1),G===1&&(We=ue),d.subVectors($,N),d.normalize();let j=Math.abs(V.dot(d));if(j>Number.EPSILON){let J=ne/j;d.multiplyScalar(-J),u.subVectors(N,K),f.copy(u).setLength(J).add(d),b.copy(f).negate();let le=f.length(),de=u.length();u.divideScalar(de),p.subVectors($,N);let q=p.length();if(p.divideScalar(q),-u.dot(b)<de&&p.dot(b)<q&&(ie=!0),R.copy(f).add(N),b.add(N),ie){let X=ue?g:m,ge=(R.x-X.x)*(b.y-X.y)-(R.y-X.y)*(b.x-X.x);(ue&&ge<0||!ue&&ge>0)&&b.copy(X)}switch(be=!1,ie?ue?(_.copy(b),w.copy(b)):(S.copy(b),y.copy(b)):L(),t.strokeLineJoin){case"bevel":F(ue,ie,z);break;case"round":ae(ue,ie),ue?C(N,y,S,z,0):C(N,_,w,z,1);break;default:let X=ne*t.strokeMiterLimit/le;if(X<1)if(t.strokeLineJoin!=="miter-clip"){F(ue,ie,z);break}else ae(ue,ie),ue?(p.subVectors(R,y).multiplyScalar(X).add(y),x.subVectors(R,S).multiplyScalar(X).add(S),P(y,z,0),P(p,z,0),P(N,z,.5),P(N,z,.5),P(p,z,0),P(x,z,0),P(N,z,.5),P(x,z,0),P(S,z,0)):(p.subVectors(R,w).multiplyScalar(X).add(w),x.subVectors(R,_).multiplyScalar(X).add(_),P(w,z,1),P(N,z,.5),P(p,z,1),P(N,z,.5),P(x,z,1),P(p,z,1),P(N,z,.5),P(_,z,1),P(x,z,1));else ie?(ue?(P(g,Z,1),P(m,Z,0),P(R,z,0),P(g,Z,1),P(R,z,0),P(b,z,1)):(P(g,Z,1),P(m,Z,0),P(R,z,1),P(m,Z,0),P(b,z,0),P(R,z,1)),ue?S.copy(R):_.copy(R)):ue?(P(y,z,0),P(R,z,0),P(N,z,.5),P(N,z,.5),P(R,z,0),P(S,z,0)):(P(w,z,1),P(N,z,.5),P(R,z,1),P(N,z,.5),P(_,z,1),P(R,z,1)),be=!0;break}}else L()}else L();!H&&G===U-1&&se(e[0],v,M,ue,!0,Z),Z=z,K=N,m.copy(S),g.copy(_)}if(!H)se(N,y,w,ue,!1,z);else if(ie&&r){let G=R,V=b;We!==ue&&(G=b,V=R),ue?(be||We)&&(V.toArray(r,0),V.toArray(r,9),be&&G.toArray(r,3)):(be||!We)&&(V.toArray(r,3),V.toArray(r,9),be&&G.toArray(r,0))}if(r){let G=[new oe,new oe,new oe],V=l*3;for(let j=V;j<Me;j+=9)G[0].set(r[j],r[j+1]),G[1].set(r[j+3],r[j+4]),G[2].set(r[j+6],r[j+7]),jt.area(G)<0&&(r[j+3]=G[0].x,r[j+4]=G[0].y)}return ce;function Fe(G,V,j){return j.subVectors(V,G),j.set(-j.y,j.x).normalize()}function P(G,V,j){r&&(r[Me]=G.x,r[Me+1]=G.y,r[Me+2]=0,o&&(o[Me]=0,o[Me+1]=0,o[Me+2]=1),Me+=3,a&&(a[Pe]=V,a[Pe+1]=j,Pe+=2)),ce+=3}function C(G,V,j,J,le){c.copy(V).sub(G).normalize(),h.copy(j).sub(G).normalize();let de=Math.PI,q=c.dot(h);Math.abs(q)<1&&(de=Math.abs(Math.acos(q))),de/=n,d.copy(V);for(let X=0,ge=n-1;X<ge;X++)u.copy(d).rotateAround(G,de),P(d,J,le),P(u,J,le),P(G,J,.5),d.copy(u);P(d,J,le),P(j,J,le),P(G,J,.5)}function L(){P(g,Z,1),P(m,Z,0),P(y,z,0),P(g,Z,1),P(y,z,0),P(w,z,1)}function F(G,V,j){V?G?(P(g,Z,1),P(m,Z,0),P(y,z,0),P(g,Z,1),P(y,z,0),P(b,z,1),P(y,j,0),P(S,j,0),P(b,j,.5)):(P(g,Z,1),P(m,Z,0),P(w,z,1),P(m,Z,0),P(b,z,0),P(w,z,1),P(w,j,1),P(b,j,0),P(_,j,1)):G?(P(y,j,0),P(S,j,0),P(N,j,.5)):(P(w,j,1),P(N,j,.5),P(_,j,1))}function ae(G,V){V&&(G?(P(g,Z,1),P(m,Z,0),P(y,z,0),P(g,Z,1),P(y,z,0),P(b,z,1),P(y,Z,0),P(N,z,.5),P(b,z,1),P(N,z,.5),P(S,Z,0),P(b,z,1)):(P(g,Z,1),P(m,Z,0),P(w,z,1),P(m,Z,0),P(b,z,0),P(w,z,1),P(w,Z,1),P(b,z,0),P(N,z,.5),P(N,z,.5),P(b,z,0),P(_,Z,1)))}function se(G,V,j,J,le,de){switch(t.strokeLineCap){case"round":le?C(G,j,V,de,.5):C(G,V,j,de,.5);break;case"square":if(le)c.subVectors(V,G),h.set(c.y,-c.x),d.addVectors(c,h).add(G),u.subVectors(h,c).add(G),J?(d.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(d.toArray(r,3),a[7]===1?u.toArray(r,9):d.toArray(r,9),u.toArray(r,0));else{c.subVectors(j,G),h.set(c.y,-c.x),d.addVectors(c,h).add(G),u.subVectors(h,c).add(G);let q=r.length;J?(d.toArray(r,q-3),u.toArray(r,q-6),u.toArray(r,q-12)):(u.toArray(r,q-6),d.toArray(r,q-3),u.toArray(r,q-12))}break;default:break}}function O(G){let V=!1;for(let J=1,le=G.length-1;J<le;J++)if(G[J].distanceTo(G[J+1])<s){V=!0;break}if(!V)return G;let j=[];j.push(G[0]);for(let J=1,le=G.length-1;J<le;J++)G[J].distanceTo(G[J+1])>=s&&j.push(G[J]);return j.push(G[G.length-1]),j}}},bm=/^\s*currentcolor\s*$/i,Sm=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Jb(i,e,t=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=e.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=$b(e,n),r===null))return null;function o(d,u,f){f.set(d,u,1),i.gradientTransform&&f.applyMatrix3(i.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),n&&f.applyMatrix3(n)}let a=document.createElement("canvas"),l;if(i.type==="linearGradient"){a.width=t,a.height=1;let d=a.getContext("2d"),u=d.createLinearGradient(0,0,t,0);wm(u,i.stops),d.fillStyle=u,d.fillRect(0,0,t,1);let f=new D,p=new D;o(i.x1,i.y1,f),o(i.x2,i.y2,p);let x=p.x-f.x,m=p.y-f.y,g=x*x+m*m||1e-20,v=x/g,M=m/g,y=-(v*f.x+M*f.y);l=new Xe().set(v,M,y,0,0,.5,0,0,1)}else{let{cx:d,cy:u,fx:f,fy:p,r:x}=i;if(x<=0)return null;a.width=t,a.height=t;let m=a.getContext("2d"),g=d-x,v=u-x,M=2*x,y=t/M;m.setTransform(y,0,0,y,-g*y,-v*y);let w=m.createRadialGradient(f,p,0,d,u,x);wm(w,i.stops),m.fillStyle=w,m.fillRect(g,v,M,M);let S=n?n.clone():new Xe;if(s&&S.multiply(new Xe().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&S.multiply(i.gradientTransform),S.determinant()===0)return null;l=new Xe().set(1/M,0,-g/M,0,1/M,-v/M,0,0,1).multiply(S.invert())}let c=new qn(a);c.colorSpace=$o,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=i.spreadMethod==="reflect"?Zi:i.spreadMethod==="repeat"?Ln:gn;return c.wrapS=h,c.wrapT=h,i.type!=="linearGradient"&&(c.generateMipmaps=!1,c.minFilter=Lt),c}function $b(i,e){let t=e?e.clone().invert():null,n=new oe,s=new _r;for(let r of i.subPaths)for(let o of r.getPoints())n.copy(o),t&&n.applyMatrix3(t),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function wm(i,e){let t=new He;for(let n of e){let s=n.color;if(n.opacity<1){t.setStyle(n.color,$o);let r=/rgb\(([^)]+)\)/.exec(t.getStyle($o));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var Qb={asphalt:{repeat:[1,1]},gravel:{repeat:[1.6,1.6]},paving:{repeat:[1/.8,1/.8],columns:2,rows:2},parking:{repeat:[1,1/.8],columns:2,rows:2},concrete:{repeat:[1/2.4,1/2.4],columns:1,rows:1},boards:{repeat:[1/1.28,1/2],columns:8,rows:0},water:{repeat:[1/3.6,1/2.4]}};function eS(i,e){let t=2*Math.PI*i,n=2*Math.PI*e,s=t*5+Math.sin(3*n+t)+.45*Math.sin(4*n-3*t),r=n*7+1.1*Math.sin(3*t+n)+.6*Math.cos(5*t-2*n),o=Math.sin(s+r)*.5+Math.cos(r-s)*.5;return .78+.035*Math.sin(s)+.05*Math.cos(r)+.035*Math.cos(n+t)+.26*o**6}function tS(i){let{repeat:e,columns:t,rows:n}=Qb[i],s=128,r=new Uint8Array(s*s*4),o=73;for(let l=0;l<s;l++)for(let c=0;c<s;c++){let h=(c+.5)/s,d=(l+.5)/s,u;if(i==="water")u=eS(h,d);else{o=o*16807%2147483647;let p=o/2147483647-.5;if(i==="asphalt")u=.86+p*.25;else if(i==="gravel")u=.87+p*.23-(p<-.4?.12:0);else{let x=h*t,m=d*n,g=Math.min(Math.abs(x-Math.round(x)),n?Math.abs(m-Math.round(m)):1),v=(Math.floor(x)+Math.floor(m))%2;i==="boards"?u=g<.045?.35:.84+.09*v+.05*Math.sin(200*h+Math.sin(d*6.28))+p*.05:i==="concrete"?u=g<.005?.73:.9+p*.12:u=g<.022?.48:.85+.12*v+p*.045}}let f=4*(c+l*s);r[f]=r[f+1]=r[f+2]=Math.round(Math.min(1,u)*255),r[f+3]=255}let a=new Ki(r,s,s);return a.name=i,a.wrapS=a.wrapT=Ln,a.repeat.set(...e),a.generateMipmaps=!0,a.minFilter=Un,a.magFilter=Lt,a.needsUpdate=!0,a}function Gi(i,e,t){e&&!i.has(e)&&i.set(e,tS(e));let n=i.get(e)||null,s=e==="water";return new on({color:t,map:n,roughness:s?.32:.92,bumpMap:n,bumpScale:s?.055:.009,transparent:!0,depthWrite:!1})}function as(i,e,t=0){let n=i/2,s=e/2,r=new en;return r.moveTo(-n+t,-s),r.lineTo(n-t,-s),t&&r.quadraticCurveTo(n,-s,n,-s+t),r.lineTo(n,s-t),t&&r.quadraticCurveTo(n,s,n-t,s),r.lineTo(-n+t,s),t&&r.quadraticCurveTo(-n,s,-n,s-t),r.lineTo(-n,-s+t),t&&r.quadraticCurveTo(-n,-s,-n+t,-s),r}function nS(i,e){if(e)return new en(e);if(i.type==="rectangle")return as(i.width,i.depth);let t=new en;return t.absellipse(0,0,i.width/2,i.depth/2,0,Math.PI*2),t}function Ir(i,e,t,n,s,r=0){let o=r?new As(e,{depth:r,bevelEnabled:!1,curveSegments:8}):new Es(e,32),a=new ft(o,t);return a.rotation.x=-Math.PI/2,a.position.y=n-r,a.renderOrder=s,a.receiveShadow=!0,i.add(a),a}function yc(i,e){return i.holes.push(e),i}function Iu(i,e,t,n,s,r){let o=Gi(t,"water",n),a=Ir(i,e,o,s,r);a.name="water";let l=a.geometry;l.computeBoundingBox();let{min:c,max:h}=l.boundingBox,d=l.attributes.position,u=[];for(let f=0;f<d.count;f++){let p=(d.getX(f)-c.x)/(h.x-c.x),x=(d.getY(f)-c.y)/(h.y-c.y),m=.67+.35*p+.31*(1-x);u.push(m,m,m)}l.setAttribute("color",new Ze(u,3)),o.vertexColors=!0}function iS(i,e,t,n,s,r,o){let a=e/6.5,l=t/4.2,c=Math.min(a,l,1),h=as(7.2*a,4.9*l,.12*c),d=as(e,t,.4*c),u=as(5.94*a,3.64*l,.23*c);Ir(i,yc(h,as(e,t,.4*c)),Gi(s,"boards","#deb586"),r+.06,o+1,.06),Ir(i,yc(d,as(5.94*a,3.64*l,.23*c)),Gi(s,null,"#fff6e3"),r+.13,o+2,.13),Iu(i,u,s,n,r+.025,o);let f=new on({color:13557217,metalness:.22,roughness:.36}),p=new St;p.position.set(2.125*a,r+.13,-t/2+.1*l),p.scale.setScalar(c);for(let x of[-.275,.275]){let m=new dr([new D(x,0,0),new D(x,.4,0),new D(x,.54,.2),new D(x,.4,.4),new D(x,-.1,.4)]);p.add(new ft(new vo(m,16,.032,8,!1),f))}for(let x of[.025,.22]){let m=new ft(new yn(.55,.035,.085),f);m.position.set(0,x,.4),p.add(m)}i.add(p)}function sS(i,e,t,n,s,r){let o=new en;o.moveTo(-.32,-.5),o.lineTo(-.14,-.5),o.lineTo(-.14,-.12),o.lineTo(.04,-.12),o.bezierCurveTo(.51,-.12,.51,.5,.04,.5),o.lineTo(-.32,.5);let a=new en;a.moveTo(-.14,.04),a.lineTo(.04,.04),a.bezierCurveTo(.26,.04,.26,.34,.04,.34),a.lineTo(-.14,.34),Ir(i,yc(o,a),Gi(r,null,"#fffdf2"),n+.002,s+1).scale.setScalar(Math.min(1.35,e*.42,t*.36))}function Tm(i,e,t,n,s){let{kind:r,color:o,shape:a,bounds:l}=i,c=new St,{width:h,depth:d}=a;if(e||c.position.set(l.center[0],0,l.center[2]),r==="pool")iS(c,h,d,o,t,s,n);else if(r==="pond"){let u=Math.min(.085,h*.045,d*.045),f=()=>as(h-u*2,d-u*2,u*.6),p=yc(as(h,d,u),f());Ir(c,p,Gi(t,"concrete","#829b92"),s+.045,n+1,.045),Iu(c,f(),t,o,s,n)}else if(r==="dugout")Iu(c,new en(e),t,o,s,n);else{let u=r==="concrete"||r==="parking"?r:"paving";Ir(c,nS(a,e),Gi(t,u,o),s,n,s).name=u,r==="parking"&&sS(c,h,d,s,n,t)}return c}var rS=([i,,e])=>new oe(i,-e),Lr=(i,e)=>i.clone().lerp(e,.5),Lu=.005;function Am(i,e,t){let n=t.x-e.x,s=t.y-e.y,r=n*n+s*s,o=r?Math.max(0,Math.min(1,((i.x-e.x)*n+(i.y-e.y)*s)/r)):0;return Math.hypot(i.x-e.x-o*n,i.y-e.y-o*s)}function Nu(i,e){(!i.length||i[i.length-1].distanceToSquared(e)>1e-16)&&i.push(e)}function Em(i,e,t){let n=e.clone().sub(i),s=t.clone().sub(i);return!n.lengthSq()||n.dot(s)>0&&Math.abs(n.cross(s))<=.002*n.length()*s.length()}function Du(i,e,t,n,s,r,o,a=0){if(a>=18||Am(t,e,s)<=Lu&&Am(n,e,s)<=Lu&&(!r||Em(e,t,s))&&(!o||Em(s,n,e))){Nu(i,s);return}let l=Lr(e,t),c=Lr(t,n),h=Lr(n,s),d=Lr(l,c),u=Lr(c,h),f=Lr(d,u);Du(i,e,l,d,f,r,!1,a+1),Du(i,f,u,h,s,!1,o,a+1)}function Uu(i){let e=[],t;for(let[n,[s,...r]]of i.entries()){let o=r.map(rS);if(s==="m")t=[o[0]],e.push(t);else if(s==="c"){let a=n===i.length-1||i[n+1][0]==="m";Du(t,t[t.length-1],...o,t.length===1,a)}else Nu(t,o[0])}return e.filter(n=>n.length>1)}function oS(i){let e=[],t=!0,n=1.8,s=[i[0]];for(let r=1;r<i.length;r++){let o=i[r-1],a=i[r],l=o.distanceTo(a),c=0;for(;c<l;){let h=Math.min(n,l-c);c+=h;let d=c>=l?a:o.clone().lerp(a,c/l);t&&Nu(s,d),n-=h,n<1e-9&&(t&&s.length>1&&e.push(s),t=!t,n=t?1.8:1.2,t&&(s=[d]))}}return t&&s.length>1&&e.push(s),e}function ea(i,e,t,n){let s=[],r=[],o=[],a=e/2,l=Math.min(Math.PI/10,2*Math.acos(1-Math.min(1,Lu/a)));function c(u,f=0,p=0){return s.push(u.x+f,u.y+p,0),r.push(u.x+f,u.y+p),s.length/3-1}function h(u,f,p,x){if(Math.abs(x)<1e-10)return;let m=Math.abs(x)===Math.PI?2*Math.ceil(Math.PI/(2*l)):Math.ceil(Math.abs(x)/l),g=Math.atan2(s[f*3+1]-u.y,s[f*3]-u.x),v=c(u),M=f;for(let y=1;y<=m;y++){let w=g+x*y/m,S=y===m?p:c(u,a*Math.cos(w),a*Math.sin(w));x>0?o.push(v,M,S):o.push(v,S,M),M=S}}for(let[u,f]of i.entries()){let p=t&&(n||u===0),x=n&&(t||u===i.length-1),m,g,v;for(let M=1;M<f.length;M++){let y=f[M-1],w=f[M],S=w.clone().sub(y).normalize(),_=-S.y*a,b=S.x*a,R=c(y,_,b),E=c(y,-_,-b),U=c(w,_,b),H=c(w,-_,-b);if(o.push(R,E,H,R,H,U),m){let N=Math.atan2(m.cross(S),m.dot(S));N>0?h(y,v,E,N):h(y,g,R,N)}else p&&h(y,R,E,Math.PI);M===f.length-1&&x&&h(w,H,U,Math.PI),m=S,g=U,v=H}}let d=new ht;return d.setAttribute("position",new Ze(s,3)),d.setAttribute("uv",new Ze(r,2)),d.setIndex(o),d.computeVertexNormals(),d}function Rm(i,e,t,n){let{shape:s,kind:r,color:o}=i,a=Uu(s.commands);if(!a.length)return null;let l=new St,{width:c,roundStart:h,roundEnd:d}=s;function u(f,p,x,m){let g=new ft(p,Gi(e,x,m));g.name=f,g.rotation.x=-Math.PI/2,g.position.y=n+.001*l.children.length,g.renderOrder=t+l.children.length,g.receiveShadow=!0,l.add(g)}if(r==="walk")u("edge",ea(a,c+.04,h,d),null,"#a79982"),u("walk",ea(a,c,h,d),"gravel",o);else{let f=Math.min(.12,c*.04);if(u("edge",ea(a,c,!1,!1),null,"#606b70"),u("road",ea(a,c-2*f,!1,!1),"asphalt",o),s.markings){let p=a.flatMap(oS);p.length&&u("markings",ea(p,Math.min(.14,c*.03),!1,!1),null,"#fffdf0")}}return l}var aS=([i,,e])=>new oe(i,-e);function Fu(i){if(i.length<3||Math.abs(jt.area(i))<1e-8)return!1;let e=(n,s,r)=>(s.x-n.x)*(r.y-n.y)-(s.y-n.y)*(r.x-n.x),t=i.map((n,s)=>{let r=i[(s+1)%i.length];return{a:n,b:r,i:s,left:Math.min(n.x,r.x),right:Math.max(n.x,r.x)}}).sort((n,s)=>n.left-s.left);for(let n=0;n<t.length;n++){let{a:s,b:r,i:o,right:a}=t[n];if(s.equals(r))return!1;for(let l=n+1;l<t.length&&t[l].left<=a;l++){let{a:c,b:h,i:d}=t[l],u=Math.abs(o-d);if(!(u===1||u===t.length-1)&&!(Math.max(s.y,r.y)<Math.min(c.y,h.y)||Math.max(c.y,h.y)<Math.min(s.y,r.y))&&e(s,r,c)*e(s,r,h)<=0&&e(c,h,s)*e(c,h,r)<=0)return!1}}return!0}function lS(i,e){let t=new Ti(new ht().setFromPoints(i),new Dn({color:14245909,transparent:!0,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.05,t.renderOrder=e,t.userData.invalidContour=!0,t}function vc(i,e,t,n=1){let s=new on({color:e,side:Ft,transparent:!0,opacity:n,depthWrite:!1}),r=new ft(i,s);return r.rotation.x=-Math.PI/2,r.position.y=.006,r.renderOrder=t,r.receiveShadow=!0,r}function Ou(i,e,t,n,s="butt"){let r=Qo.getStrokeStyle(e,t,"round",s),o=Qo.pointsToStroke(i,r,6);return o?vc(o,t,n):null}function cS({shape:i,color:e,kind:t},n){let s=new vn;for(let[o,...a]of i.commands){let l=a.flatMap(([c,,h])=>[c,-h]);o==="m"&&s.moveTo(...l),o==="l"&&s.lineTo(...l),o==="c"&&s.bezierCurveTo(...l)}let r=t==="redline"?n+3:n;return Ou(s.getPoints(16),i.width,e,r,i.roundStart&&i.roundEnd?"round":"butt")}function Cm(i,e){let t=i.length,n=new Map,s=a=>4+a*4,r=s(t),o=new Map;for(let a of i)a.kind==="road"&&o.set(a,o.size);for(let a of i)a.kind!=="road"&&o.set(a,o.size);return{gridOrder:r+1,footprint(a){let l=o.get(a);return hS(a,e,n,s(l),r,.012+.018*l/t)}}}function hS(i,e,t,n,s,r){let{kind:o,shape:a,color:l,bounds:c}=i;if(i.detail==="route")return Rm(i,t,n,r);if(a.type==="label")return null;if(a.type==="stroke")return cS(i,s);let h=a.points?.map(aS);if(h&&(h[0].equals(h.at(-1))&&h.pop(),!Fu(h)))return lS(h,s+4);if(i.detail==="surface"){let p=Tm(i,h,t,n,r);if(o==="dugout"){let x=Ou([...h,h[0]],.09,"#527d71",n+1);x&&(x.position.y=r+.003,p.add(x))}return p}if(a.type==="polygon"){let p=Math.abs(jt.area(h)),x=new Es(new en(h));if(o!=="parcel")return vc(x,l,n,o==="area"?.65:1);let m=new St;m.userData.area=p,m.add(vc(x,l,1,.22));let g=Ou([...h,h[0]],e,l,s+2);return g&&m.add(g),m}let u=a.type==="rectangle"?new Rn(a.width,a.depth):new co(.5,40).scale(a.width,a.depth,1),f=vc(u,l,n,o==="orchard"?.58:1);return f.position.x=c.center[0],f.position.z=c.center[2],f}function uS(i,e){let{width:t,depth:n}=i.shape,[s,,r]=i.bounds.center,o={minX:s-t/2,maxX:s+t/2,minZ:r-n/2,maxZ:r+n/2},a=t>n,l=a?"X":"Z",c=a?"Z":"X",h=0,d=!1;for(let u of e){if(!["entry","deck","house"].includes(u.kind))continue;let f=u.bounds,p=Math.min(o["max"+c],f["max"+c])-Math.max(o["min"+c],f["min"+c]);if(p<=h)continue;let x=Math.abs(f["min"+l]-o["max"+l])<.01;(x||Math.abs(f["max"+l]-o["min"+l])<.01)&&(h=p,d=x)}return(a?Math.PI/2:0)-(d?Math.PI:0)}var Bu=({kind:i,species:e,color:t})=>i+t+(e||"");function dS(i,e,t){let{kind:n,shape:s,color:r,bounds:o}=i,a=n==="tree"||n==="shrub",l=a?Bu(i):n+r;if(n==="septic"&&(l+=":"+s.width+":"+s.depth),s.roof&&(l+=":"+s.roof.type+":"+s.roof.rise/s.roof.height),!e.has(l)){let x;if(a)x=hm(i);else{let M=$n();(ym[n]||Mm[n])(M,r,s),x=M.build()}let m=new Qt().setFromObject(x),g=m.getCenter(new D),v=m.getSize(new D);x.traverse(M=>{M.geometry.translate(-g.x,-m.min.y,-g.z)}),m.setFromObject(x).getSize(v),e.set(l,{base:x,size:v})}let{base:c,size:h}=e.get(l),d=c.clone(),u=i.heightM??s.roof?.height??(a?cm(i):h.y),f=n==="stairs"?uS(i,t):s.vertical?-Math.PI/2:0,p=Math.abs(f)===Math.PI/2;return d.rotation.y=f,d.scale.set((p?s.depth:s.width)/h.x,u/h.y,(p?s.width:s.depth)/h.z),d.userData.height=u,d.position.fromArray(o.center),d}function fS(i,e,t){if(!e.batch){let s=new wi(t.geometry,t.material,e.count);s.castShadow=s.receiveShadow=!0,s.userData.instances=[],i.add(s),e.batch=s}let{batch:n}=e;t.updateMatrix(),n.setMatrixAt(n.userData.instances.length,t.matrix),n.userData.instances.push(t.userData)}function Pm({sheet:i,objects:e},t){let n=new St,s=new St,{box:r,build:o}=$n(),{width:a,depth:l,maxX:c,maxZ:h}=i;r(9727824,a-.04,.54,l-.04,0,-.51,0),r(7887171,a,.15,l,0,-.23,0);let d=e.some(S=>S.kind==="parcel");if(r(d?13490091:9747310,a,.16,l,0,-.08,0),n.add(o(),s),Math.min(a,l)>=.5){let S=$n();for(let _ of[-1,1]){S.box(16776682,a,.02,.072,0,.014,_*(h-.04)),S.box(16776682,.072,.02,l,_*(c-.04),.014,0);for(let b of[-1,1])S.box(16447977,.22,.24,.22,_*(c-.11),.12,b*(h-.11)),S.box(4683610,.23,.06,.23,_*(c-.11),.27,b*(h-.11))}s.add(S.build())}let u=new Map,f=new Map,p=new Map;for(let S of e){if(S.kind!=="tree"&&S.kind!=="shrub")continue;let _=Bu(S);f.has(_)||f.set(_,{count:0}),f.get(_).count++}let x={models:[],parcels:[],surfaces:[],routes:[],outlines:[],flat:[],skipped:[]},m=Math.min(.32,Math.max(.07,Math.max(a,l)/390)),{footprint:g,gridOrder:v}=Cm(e,m);for(let S of e){let _=S.kind==="text"&&t?t(S):Ko.has(S.kind)?um(S,u,g):S.detail==="model"?dS(S,u,e):g(S);if(!_){x.skipped.push(S.id);continue}S.shape.rotation&&_.rotateOnWorldAxis(new D(0,1,0),-S.shape.rotation*Math.PI/180),_.userData.height&&(_.userData.bounds=S.bounds,p.set(S.id,_.userData.height)),_.userData.objectId=S.id;let b=S.detail==="outline"||S.detail==="annotation",R=f.get(Bu(S));R?.count>=8?fS(n,R,_):(b?s:n).add(_),_.userData.invalidContour?x.outlines.push(S.id):S.kind==="parcel"?x.parcels.push(S.id):S.detail==="surface"?x.surfaces.push(S.id):S.detail==="route"?x.routes.push(S.id):S.detail==="model"?x.models.push(S.id):x.flat.push(S.id)}let M=[];for(let S=1;S<a;S++)M.push(S-c,.01,-h,S-c,.01,h);for(let S=1;S<l;S++)M.push(-c,.01,S-h,c,.01,S-h);let y=new ht;y.setAttribute("position",new Ze(M,3));let w=new ws(y,new Dn({color:16121831,transparent:!0,opacity:.45,depthWrite:!1}));return w.renderOrder=v,w.visible=!1,s.add(w),{plot:n,drawing:s,grid:w,summary:x,heights:p}}var Os=1e-8,Us=(i,e,t)=>(e.x-i.x)*(t.y-i.y)-(e.y-i.y)*(t.x-i.x),ta=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y);function Lm(i,e){let t=!1;for(let n=0,s=i.length-1;n<i.length;s=n++){let r=i[s],o=i[n];if(Math.abs(Us(r,o,e))<Os&&(e.x-r.x)*(e.x-o.x)+(e.y-r.y)*(e.y-o.y)<=Os)return!0;r.y>e.y!=o.y>e.y&&e.x<r.x+(o.x-r.x)*(e.y-r.y)/(o.y-r.y)&&(t=!t)}return t}function ku(i,e,t){let n=Us(i,e,t);if(Math.abs(n)<Os)return;if(n<0)return ku(e,i,t);let s=e.x-i.x,r=e.y-i.y,o=t.x-i.x,a=t.y-i.y,l=s*s+r*r,c=o*o+a*a,h=(a*l-r*c)/(2*n),d=(s*c-o*l)/(2*n);return{a:i,b:e,c:t,area:n/2,cx:i.x+h,cy:i.y+d,r2:h*h+d*d}}function pS(i){let e=i.map(c=>c.x),t=i.map(c=>c.y),n=Math.min(...e),s=Math.min(...t),r=Math.max(Math.max(...e)-n,Math.max(...t)-s)*64;if(r<.001)return[];let o=[...i,{x:n-r,y:s-r},{x:n+2*r,y:s-r},{x:n,y:s+2*r}],a=new Map(o.map((c,h)=>[c,h])),l=[ku(...o.slice(-3))];for(let c of i){let h=new Map,d=[];for(let u of l){if((c.x-u.cx)**2+(c.y-u.cy)**2>u.r2+Os){d.push(u);continue}for(let[f,p]of[[u.a,u.b],[u.b,u.c],[u.c,u.a]]){let x=a.get(f),m=a.get(p),g=Math.min(x,m)*o.length+Math.max(x,m);h.delete(g)||h.set(g,[f,p])}}for(let[u,f]of h.values()){let p=ku(u,f,c);p&&d.push(p)}l=d}return l.filter(c=>[c.a,c.b,c.c].every(h=>a.get(h)<i.length))}function mS({a:i,b:e,c:t},n){let s=[[i,e],[e,t],[t,i]];if(!Lm(n,{x:(i.x+e.x+t.x)/3,y:(i.y+e.y+t.y)/3}))return!1;for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],l=0,c=1;for(let[h,d]of s){let u=Us(h,d,o)-Os,f=Us(h,d,a)-Os;if(u<=0&&f<=0){c=0;break}u<=0&&(l=Math.max(l,u/(u-f))),f<=0&&(c=Math.min(c,u/(u-f)))}if(l<c)return!1}return!0}function Im(i,e){if(i.length<3)return[];let t=i.map(s=>{let r=1/0;for(let o of i)o!==s&&(r=Math.min(r,ta(s,o)));return r}).sort((s,r)=>s-r),n=(t[Math.floor((t.length-1)/2)]+t[Math.floor(t.length/2)])/2;return pS(i).filter(s=>{let{a:r,b:o,c:a}=s,l=Math.max(ta(r,o),ta(o,a),ta(a,r));return l<=2.5*n&&2*s.area>=.1*l**2&&mS(s,e)})}function gS(i,e){for(let{a:t,b:n,c:s,area:r}of i){let o=Us(n,s,e),a=Us(s,t,e),l=Us(t,n,e);if(Math.min(o,a,l)>=-Os)return(t.z*o+n.z*a+s.z*l)/(2*r)}}function Dm({survey:i,sheet:e,objects:t}){let{minX:n,maxX:s,minZ:r,maxZ:o}=e,a=i.hasParcels?t.filter(m=>m.kind==="parcel").map(m=>m.shape.points.map(([g,,v])=>new oe(g,v))).filter(Fu):[[new oe(n,r),new oe(s,r),new oe(s,o),new oe(n,o)]],l=a.reduce((m,g)=>m+Math.abs(jt.area(g)),0),c=i.points||[],h=c.filter((m,g)=>!c.some((v,M)=>(M<g||v.z!==m.z)&&ta(m,v)<.001)).sort((m,g)=>m.x-g.x||m.y-g.y),d=[],u=[],f=new Set,p=32;for(let m of a){let g=h.filter(M=>Lm(m,M));for(let M of g)f.add(M);if(d.push(...Im(g,m)),g.length<4)continue;let v=Math.min(p,g.length);for(let M=0;M<v;M++){let y=g[Math.floor(M*g.length/v)],w=gS(Im(g.filter(S=>S!==y),m),y);w!==void 0&&u.push({observed:y.z,predicted:w,error:Math.abs(w-y.z)})}p-=v}let x=Array.from(f,m=>m.z);return{rings:a,area:l,faces:d,marks:[...f],checks:u,skipped:c.length-f.size,covered:d.reduce((m,g)=>m+g.area,0),low:f.size?Math.min(...x):0,high:f.size?Math.max(...x):0}}var na=i=>i.toLocaleString("uk-UA",{minimumFractionDigits:2,maximumFractionDigits:2})+" \u043C",Nm=i=>i.toLocaleString("uk-UA",{maximumFractionDigits:1}),zu=["#21699b","#49bba6","#f4ba53"];function Um(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let s=new qn(n);return s.colorSpace=Rt,s}function xS(i,e,t){let n=[],s=[];for(let{a,b:l,c}of i)for(let h of[a,l,c])n.push(h.x,h.z-e,h.y),s.push(t===e?.5:(h.z-e)/(t-e),.5);let r=new ht;r.setAttribute("position",new Ze(n,3)),r.setAttribute("uv",new Ze(s,2));let o=Um(256,1,a=>{let l=a.createLinearGradient(0,0,256,0);zu.forEach((c,h)=>l.addColorStop(h/2,c)),a.fillStyle=l,a.fillRect(0,0,256,1)});return new ft(r,new Gt({map:o,side:Ft}))}function Om(i,e,t){let{marks:n,faces:s,rings:r,area:o,covered:a,checks:l,skipped:c,low:h,high:d}=Dm(i),u=new bs,f=new ft(new Rn(i.sheet.width,i.sheet.depth),new Gt({color:14739171}));f.rotation.x=-Math.PI/2,f.position.y=-.05,u.add(f);for(let y of r){let w=new ht().setFromPoints(y.map(S=>new D(S.x,-.025,S.y)));u.add(new Ti(w,new Dn({color:5796202})))}let p=s.length?xS(s,h,d):null;p&&u.add(p);let x=n.map(y=>new D(y.x,p?y.z-h:0,y.y)),m;if(x.length){let y=Um(64,64,S=>{for(let[_,b]of[[31,"#22473e"],[27,"white"],[16,"#153f37"]])S.fillStyle=b,S.beginPath(),S.arc(32,32,_,0,2*Math.PI),S.fill()}),w=new Ji(new ht().setFromPoints(x),new Ai({map:y,size:12,sizeAttenuation:!1,transparent:!0,depthTest:!1,depthWrite:!1}));m=new Ji(new ht().setFromPoints([new D]),new Ai({map:y,size:21,sizeAttenuation:!1,transparent:!0,depthTest:!1,depthWrite:!1})),m.visible=!1,m.renderOrder=1,u.add(w,m)}e("terrainStats").textContent=p?"\u041F\u043E\u043A\u0440\u0438\u0442\u0442\u044F "+Nm(a/o*100)+" % \xB7 "+Nm(a)+" \u043C\xB2":i.survey.points?"\u0417\u0430\u043C\u0430\u043B\u043E \u0434\u0430\u043D\u0438\u0445 \u0434\u043B\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u0456. \u041E\u0441\u043D\u043E\u0432\u0430 \u043F\u043B\u043E\u0441\u043A\u0430.":"\u041D\u0435\u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0456 \u0434\u0430\u043D\u0456 \u0430\u0431\u043E \u043F\u043E\u043D\u0430\u0434 512 \u0442\u043E\u0447\u043E\u043A.",e("terrainMarks").textContent="\u041F\u043E\u0437\u043D\u0430\u0447\u043E\u043A \u0443 \u043C\u0435\u0436\u0430\u0445 \u2014 "+n.length+(c?" \xB7 \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E "+c:""),e("terrainScale").hidden=!p,e("terrainLow").textContent=na(h),e("terrainHigh").textContent=na(d),e("terrainRamp").style.background=h===d?zu[1]:"linear-gradient(to right,"+zu.join(",")+")",e("terrainCheck").textContent=l.length?(l.length===1?"\u041E\u0434\u043D\u0430 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0430 \u0442\u043E\u0447\u043A\u0430 \xB7 \u0440\u0456\u0437\u043D\u0438\u0446\u044F ":"\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0435\u043D\u043E \u0442\u043E\u0447\u043E\u043A \u2014 "+l.length+". \u0421\u0435\u0440\u0435\u0434\u043D\u044F \u0430\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u0430 \u0440\u0456\u0437\u043D\u0438\u0446\u044F ")+na(l.reduce((y,w)=>y+w.error,0)/l.length)+".":"\u041D\u0435\u043C\u0430\u0454 \u0442\u043E\u0447\u043E\u043A \u0434\u043B\u044F \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u043A\u0438.",e("terrainCheck").hidden=!p;let g=e("terrainReading");g.textContent=p?"\u041D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C \u0442\u043E\u0447\u043A\u0443 \u0430\u0431\u043E \u043A\u043E\u043B\u044C\u043E\u0440\u043E\u0432\u0443 \u0434\u0456\u043B\u044F\u043D\u043A\u0443":n.length?"\u041D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C \u0442\u043E\u0447\u043A\u0443, \u0449\u043E\u0431 \u043F\u043E\u0431\u0430\u0447\u0438\u0442\u0438 \u0432\u0438\u0441\u043E\u0442\u0443":"";let v=new Di;function M(y,w,S,_){let b=14,R=-1;if(x.forEach((U,H)=>{let N=U.clone().project(w),K=Math.hypot((N.x-y.x)*S,(N.y-y.y)*_)/2;Math.abs(N.z)<=1&&K<b&&(b=K,R=H)}),!m)return;if(t(),R>=0){m.visible=!0,m.position.copy(x[R]),g.textContent="\u041F\u043E\u0437\u043D\u0430\u0447\u043A\u0430 \u043D\u0430 \u043F\u043B\u0430\u043D\u0456 \xB7 "+na(n[R].z);return}v.setFromCamera(y,w);let E=p&&v.intersectObject(p)[0];m.visible=!!E,E&&m.position.copy(E.point),g.textContent=E?"\u041E\u0446\u0456\u043D\u043A\u0430 \u043C\u0456\u0436 \u0442\u043E\u0447\u043A\u0430\u043C\u0438 \xB7 "+na(E.point.y+h):"\u0422\u0443\u0442 \u043D\u0435\u043C\u0430\u0454 \u0434\u0430\u043D\u0438\u0445 \u043F\u0440\u043E \u0432\u0438\u0441\u043E\u0442\u0443"}return{scene:u,probe:M}}var km=70*Math.PI/180,_S=new un(new D(0,1,0),0),Fm=new Di;function Dr(i,e){return i.updateMatrixWorld(),Fm.setFromCamera(e,i),Fm.ray.intersectPlane(_S,new D)}function Bm(i,e,t,n){let s=i.object,r=Dr(s,e);if(!r||!Number.isFinite(n)||n<=0)return;n!==1&&i.dollyIn(1/n);let o=Dr(s,t);if(!o)return;let a=r.sub(o);a.y=0,i.target.add(a),s.position.add(a),i.update()}function Gu(i,e,t,n,s=!0){let r=i.object;return{preset:t,grid:n,shadows:s,overhead:r.isOrthographicCamera===!0,zoom:r.zoom,x:i.target.x-e.minX,y:i.target.z-e.minZ,focusHeight:i.target.y,offset:r.position.clone().sub(i.target).toArray()}}function Vu(i,e,t){let n=i.object;i.target.set(t.x+e.minX,t.focusHeight??0,t.y+e.minZ),n.position.fromArray(t.offset).add(i.target),n.zoom=t.zoom,n.updateProjectionMatrix(),i.update()}function zm(i,e,t,n,s){let r=new Map,o=null,a={capture:!0,passive:!1,signal:t};function l(p){let x=i.getBoundingClientRect();return{x:p.clientX-x.left,y:p.clientY-x.top}}function c(p){return{x:2*p.x/i.clientWidth-1,y:1-2*p.y/i.clientHeight}}function h(){let[p,x]=r.values();return!p||r.size>2?null:x?{x:(p.x+x.x)/2,y:(p.y+x.y)/2,span:Math.max(8,Math.hypot(x.x-p.x,x.y-p.y))}:p}function d(){let p=h(),x=o;if(o=p,!(!x||!p||x.x===p.x&&x.y===p.y&&x.span===p.span))if(s(),r.size===2)Bm(e,c(x),c(p),p.span/x.span);else{let m=2*Math.PI/i.clientHeight;e.rotateLeft((p.x-x.x)*m),e.rotateUp((p.y-x.y)*m)}}function u(p){p.pointerType==="touch"&&(p.stopImmediatePropagation(),p.cancelable&&p.preventDefault(),p.type==="pointerdown"?(d(),i.setPointerCapture(p.pointerId),r.set(p.pointerId,l(p)),o=h()):r.has(p.pointerId)&&(p.type==="pointermove"?(r.set(p.pointerId,l(p)),n()):(d(),r.delete(p.pointerId),o=h())))}for(let p of["pointerdown","pointermove","pointerup","pointercancel","lostpointercapture"])i.addEventListener(p,u,a);function f(){for(let p of r.keys())i.hasPointerCapture(p)&&i.releasePointerCapture(p);r.clear(),o=null}i.ownerDocument.defaultView.addEventListener("blur",f,{signal:t}),t.addEventListener("abort",f,{once:!0});for(let p of["gesturestart","gesturechange","gestureend"])i.addEventListener(p,x=>x.preventDefault(),a);return i.addEventListener("wheel",p=>{if(p.stopImmediatePropagation(),p.preventDefault(),r.size||!p.deltaY)return;let x=c(l(p)),m=p.deltaMode===1?16:p.deltaMode===2?i.clientHeight:1,g=p.deltaY*m*(p.ctrlKey?10:1);s(),Bm(e,x,x,Math.exp(-Math.max(-500,Math.min(500,g))*.0015)),n()},a),{flush:d,reset:f,get active(){return r.size>0}}}function Gm(i){let e=new Map,t=new Map,n=i.clone();return Vm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Vm(i.children[n],e.children[n],t)}var Mc=class extends Nn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ku(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new bc(t,at.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new bc(t,at.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new cd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Li.extractUrlBase(e);o=Li.resolveURL(c,this.path)}else o=Li.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new es(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ym){try{o[at.KHR_BINARY_GLTF]=new hd(e)}catch(d){s&&s(d);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new xd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case at.KHR_MATERIALS_UNLIT:o[d]=new Yu;break;case at.KHR_DRACO_MESH_COMPRESSION:o[d]=new ud(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[d]=new dd;break;case at.KHR_MESH_QUANTIZATION:o[d]=new fd;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function yS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Nt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qu=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new He(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Cs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Eo(h),c.distance=d;break;case"spot":c=new Ao(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Yu=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return Gt}extendParams(e,t,n){let s=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}},Zu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ku=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new oe(r,r)}return Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},$u=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Rt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(r[0],r[1],r[2],dn),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},id=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(r[0],r[1],r[2],dn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Rt)),Promise.all(s)}},sd=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},rd=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let n=Nt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ad=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},ld=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},bc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}},cd=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Bn.TRIANGLES&&c.mode!==Bn.TRIANGLE_STRIP&&c.mode!==Bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(let p of d){let x=new Qe,m=new D,g=new zt,v=new D(1,1,1),M=new wi(p.geometry,p.material,u);for(let w=0;w<u;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),M.setMatrixAt(w,x.compose(m,g,v));let y=null;for(let w in l)if(w==="_COLOR_0"){let S=l[w];M.instanceColor=new Si(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let _=M.geometry;y=new ht,y.name=_.name;for(let b in _.attributes)y.setAttribute(b,_.attributes[b]);for(let b in _.morphAttributes)y.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let b of _.groups)y.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),M.geometry=y}let S=l[w];y.setAttribute(w,new Si(S.array,S.itemSize,S.normalized))}Ct.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Ym="glTF",ia=12,Hm={JSON:1313821514,BIN:5130562},hd=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ia),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ia,r=new DataView(e,ia),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Hm.JSON){let c=new Uint8Array(e,ia+o,a);this.content=n.decode(c)}else if(l===Hm.BIN){let c=ia+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ud=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let d=md[h]||h.toLowerCase();a[d]=o[h]}for(let h in e.attributes){let d=md[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],f=Nr[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}d(f)},a,c,dn,u)})})}},dd=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},fd=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},Sc=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,p=e*c,x=p-c,m=-2*f+3*u,g=f-u,v=1-m,M=g-u+d;for(let y=0;y!==a;y++){let w=o[x+y+a],S=o[x+y+l]*h,_=o[p+y+a],b=o[p+y]*h;r[y]=v*w+M*S+m*_+g*b}return r}},vS=new zt,pd=class extends Sc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return vS.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wm={9728:At,9729:Lt,9984:Mr,9985:_l,9986:Lo,9987:Un},Xm={33071:gn,33648:Zi,10497:Ln},Hu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},MS={CUBICSPLINE:void 0,LINEAR:vs,STEP:ys},Wu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new on({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),i.DefaultMaterial}function Fs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function SS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function wS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function TS(i){let e,t=i.extensions&&i.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xu(t.attributes):e=i.indices+":"+Xu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Xu(i.targets[n]);return e}function Xu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function AS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ES=new Qe,xd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new So(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ro(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new es(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Fs(r,a,s),pi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Li.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Hu[s.type],a=Nr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Jt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Hu[s.type],c=Nr[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(f&&f!==d){let g=Math.floor(u/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,M=t.cache.get(v);M||(x=new c(a,g*f,s.count*f/h),M=new lr(x,f/h),t.cache.add(v,M)),m=new cr(M,l,u%f/h,p)}else a===null?x=new c(s.count*l):x=new c(a,u,s.count*l),m=new Jt(x,l,p);if(s.sparse!==void 0){let g=Hu.SCALAR,v=Nr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new v(o[1],M,s.sparse.count*g),S=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new Jt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,b=w.length;_<b;_++){let R=w[_];if(m.setX(R,S[_*l]),l>=2&&m.setY(R,S[_*l+1]),l>=3&&m.setZ(R,S[_*l+2]),l>=4&&m.setW(R,S[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Wm[u.magFilter]||Lt,h.minFilter=Wm[u.minFilter]||Un,h.wrapS=Xm[u.wrapS]||Ln,h.wrapT=Xm[u.wrapT]||Ln,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==At&&h.minFilter!==Lt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(f,p){t.parse(u,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Wt(m);g.needsUpdate=!0,f(g)}),t.load(Li.resolveURL(u,r.path),x,void 0,p)})})}let d=h.then(function(u){return c===!0&&a.revokeObjectURL(l),pi(u,o),u.userData.mimeType=o.mimeType||AS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ai,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Dn,_n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return on}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let d=s[at.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],dn),a.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Rt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ft);let h=r.alphaMode||Wu.OPAQUE;if(h===Wu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Gt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new oe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Gt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Gt){let d=r.emissiveFactor;a.emissive=new He().setRGB(d[0],d[1],d[2],dn)}return r.emissiveTexture!==void 0&&o!==Gt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(c).then(function(){let d=new o(a);return r.name&&(d.name=r.name),pi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Fs(s,d,r),d})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return qm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=TS(c),d=s[h];if(d)o.push(d.promise);else{let u;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=qm(new ht,c,t),c.mode===Bn.TRIANGLE_STRIP?u=u.then(f=>bu(f,ko)):c.mode===Bn.TRIANGLE_FAN&&(u=u.then(f=>bu(f,Sr))),s[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?bS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=o[f],g,v=c[f];if(m.mode===Bn.TRIANGLES||m.mode===Bn.TRIANGLE_STRIP||m.mode===Bn.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&y?new so(x,v):new ft(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Bn.LINES)g=new ws(x,v);else if(m.mode===Bn.LINE_STRIP)g=new Ss(x,v);else if(m.mode===Bn.LINE_LOOP)g=new Ti(x,v);else if(m.mode===Bn.POINTS)g=new Ji(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&wS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),pi(g,r),m.extensions&&Fs(s,g,m),t.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Fs(s,d[0],r),d[0];let u=new St;r.extensions&&Fs(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(wr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Yn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let d=o[c];if(d){a.push(d);let u=new Qe;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ro(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],p=s.samplers[f.sampler],x=f.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],p=d[2],x=d[3],m=d[4],g=[];for(let M=0,y=u.length;M<y;M++){let w=u[M],S=f[M],_=p[M],b=x[M],R=m[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let E=n._createAnimationTracks(w,S,_,b,R);if(E)for(let U=0;U<E.length;U++)g.push(E[U])}let v=new bo(r,void 0,g);return pi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,ES)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,p=d[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new hr:c.length>1?h=new St:c.length===1?h=c[0]:h=new Ct,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=o),pi(h,r),r.extensions&&Fs(n,h,r),r.matrix!==void 0){let d=new Qe;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new St;n.name&&(r.name=s.createUniqueName(n.name)),pi(r,n),n.extensions&&Fs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++){let u=l[h];u.parent!==null?r.add(Gm(u)):r.add(u)}let c=h=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof _n||u instanceof Wt)&&d.set(u,f);return h.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ls[r.path]===ls.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(ls[r.path]){case ls.weights:h=Ci;break;case ls.rotation:h=Pi;break;case ls.translation:case ls.scale:h=Qi;break;default:n.itemSize===1?h=Ci:h=Qi;break}let d=s.interpolation!==void 0?MS[s.interpolation]:vs,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+ls[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Pi?pd:Sc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function RS(i,e,t){let n=e.attributes,s=new Qt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=gd(Nr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){let x=gd(Nr[u.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new xn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function qm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=md[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ot.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),pi(i,e),RS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?SS(i,e.targets,t):i})}var Km=10*1024*1024,Zt=()=>{throw new Error("Unsupported house GLB")};function CS(i){(i.byteLength>Km||i.byteLength<28)&&Zt();let e=new DataView(i),t=h=>e.getUint32(h,!0),n=t(12),s=20+n;(t(0)!==1179937895||t(4)!==2||t(8)!==i.byteLength||t(16)!==1313821514||s+8>i.byteLength||t(s+4)!==5130562||s+8+t(s)!==i.byteLength)&&Zt();let r=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,n)));(r.asset.version!=="2.0"||r.buffers.length!==1||r.buffers[0].uri!=null||r.buffers[0].byteLength>t(s)||r.nodes.length>512||["images","textures","animations","skins","cameras","extensionsUsed","extensionsRequired"].some(h=>r[h]?.length))&&Zt(),r.accessors.some(h=>h.sparse||h.bufferView==null||!(h.count>0&&h.count<=75e4))&&Zt(),r.meshes.some(h=>h.primitives.some(d=>d.targets||d.extensions||(d.mode??4)!==4))&&Zt();let o=new Set,a=0,l=0;function c(h){o.has(h)&&Zt(),o.add(h);let d=r.nodes[h];if((d.extensions||d.skin!=null||d.camera!=null)&&Zt(),d.matrix&&(d.matrix.length!==16||!d.matrix.every(Number.isFinite)||!new Qe().fromArray(d.matrix).determinant())&&Zt(),d.scale&&d.scale.some(u=>!Number.isFinite(u)||u===0)&&Zt(),d.mesh!=null)for(let u of r.meshes[d.mesh].primitives){let f=r.accessors[u.indices??u.attributes.POSITION].count;a+=f/3,(f%3||a>25e4||++l>256)&&Zt()}for(let u of d.children||[])c(u)}for(let h of r.scenes)for(let d of h.nodes)c(d);l||Zt()}async function PS(i){CS(i);let e=new pr;e.setURLModifier(Zt);let{scene:t}=await new Mc(e).parseAsync(i,"");t.updateMatrixWorld(!0),t.traverse(l=>{if(l.matrixWorld.elements.every(Number.isFinite)||Zt(),l.userData={},!l.isMesh)return;let{geometry:c,material:h}=l;(!h.isMeshStandardMaterial||l.isInstancedMesh||l.isSkinnedMesh)&&Zt();let d=c.getAttribute("position");d.itemSize!==3&&Zt();for(let f of Object.values(c.attributes))f.count!==d.count&&Zt();let u=c.index;if(u)for(let f=0;f<u.count;f++)(!Number.isInteger(u.getX(f))||u.getX(f)<0||u.getX(f)>=d.count)&&Zt();c.computeBoundingBox(),c.computeBoundingSphere(),l.castShadow=l.receiveShadow=!0});let n=new Qt().setFromObject(t,!0),s=n.getSize(new D);s.toArray().every(l=>Number.isFinite(l)&&l>1e-6)||Zt();let r=n.getCenter(new D);t.position.set(-r.x,-n.min.y,-r.z);let o=new St,a=new St;return o.add(t),a.add(o),{root:a,pivot:o,size:s}}function Zm(i,e,t,n=0){let{root:s,pivot:r,size:o}=i,{width:a,depth:l,vertical:c,rotation:h=0}=e.shape,d=(n+(c?1:0))%4;return r.rotation.y=-d*Math.PI/2,s.scale.set(a/(d%2?o.z:o.x),t/o.y,l/(d%2?o.x:o.z)),s.rotation.y=-h*Math.PI/180,s.position.fromArray(e.bounds.center),s.userData={objectId:e.id,bounds:e.bounds,height:t},s.updateMatrixWorld(!0),s}function jm(i,e,t){let n=new Map,s=null,r=0,o=i("houseFile"),a=i("houseStatus"),l="GLB \u0434\u043E 10 \u041C\u0456\u0411 \u0431\u0435\u0437 \u0442\u0435\u043A\u0441\u0442\u0443\u0440. \u041B\u0438\u0448\u0435 \u0434\u043E \u0432\u0438\u0445\u043E\u0434\u0443 \u0437 3D.";function c(d,u){if(r++,s=d?.kind==="house"?{item:d,node:u}:null,i("housePreview").hidden=!s,!s)return!1;let f=n.get(d.id);return i("houseOpen").disabled=!1,i("houseOpen").querySelector("span").textContent=f?"\u0417\u0430\u043C\u0456\u043D\u0438\u0442\u0438 GLB":"\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 GLB",i("houseTurn").hidden=i("houseRestore").hidden=!f,a.classList.remove("error"),a.textContent=f?f.name+" \xB7 "+f.turns*90+"\xB0 \xB7 \u0434\u043E \u0432\u0438\u0445\u043E\u0434\u0443 \u0437 3D":l,!!f}i("houseOpen").onclick=()=>o.click(),o.onchange=async()=>{let d=o.files[0];if(o.value="",!s||!d)return;let{item:u,node:f}=s,p=++r,x=n.get(u.id);i("houseOpen").disabled=!0,a.textContent="\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u043C\u043E\u0434\u0435\u043B\u0456\u2026",a.classList.remove("error");let m;try{d.size>Km&&Zt(),m=await PS(await d.arrayBuffer())}catch{if(p!==r)return;i("houseOpen").disabled=!1,a.textContent="\u041C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u0437\u043C\u0456\u043D\u0435\u043D\u043E. \u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0447\u043D\u0438\u0439 GLB 2.0 \u0434\u043E 10 \u041C\u0456\u0411 \u0431\u0435\u0437 \u0442\u0435\u043A\u0441\u0442\u0443\u0440 \u0456 \u0441\u0442\u0438\u0441\u043D\u0435\u043D\u043D\u044F.",a.classList.add("error");return}if(p!==r)return t(m.root);let g=x?.original??f;Zm(m,u,g.userData.height),n.set(u.id,{model:m,original:g,turns:0,name:d.name}),e(f,m.root),x&&t(x.model.root)},i("houseTurn").onclick=()=>{let{item:d,node:u}=s,f=n.get(d.id);f.turns=(f.turns+1)%4,Zm(f.model,d,u.userData.height,f.turns),e(u,u)},i("houseRestore").onclick=()=>{let{item:d,node:u}=s,{original:f}=n.get(d.id);n.delete(d.id),e(u,f),t(u)};function h(){c(null);for(let{model:d,original:u}of n.values())d.root.parent.add(u),d.root.removeFromParent(),t(d.root);n.clear()}return{display:c,clear:h}}var _d=fs(Br(),1),Jm=fs(mc(),1);var IS={house:"\u0411\u0443\u0434\u0438\u043D\u043E\u043A",deck:"\u0422\u0435\u0440\u0430\u0441\u0430",entry:"\u0412\u0445\u0456\u0434",stairs:"\u0421\u0445\u043E\u0434\u0438",base:"\u0411\u0430\u0437\u0430",gazebo:"\u0410\u043B\u044C\u0442\u0430\u043D\u043A\u0430",greenhouse:"\u0422\u0435\u043F\u043B\u0438\u0446\u044F",shed:"\u0421\u0430\u0440\u0430\u0439",pergola:"\u041F\u0435\u0440\u0433\u043E\u043B\u0430",carport:"\u041D\u0430\u0432\u0456\u0441",carportShed:"\u041D\u0430\u0432\u0456\u0441 \u0456\u0437 \u0441\u0430\u0440\u0430\u0454\u043C",grill:"\u041C\u0430\u043D\u0433\u0430\u043B",firePit:"\u0412\u043E\u0433\u043D\u0438\u0449\u0435",birdFeeder:"\u0413\u043E\u0434\u0456\u0432\u043D\u0438\u0447\u043A\u0430",well:"\u041A\u0440\u0438\u043D\u0438\u0446\u044F",fountain:"\u0424\u043E\u043D\u0442\u0430\u043D",manhole:"\u041B\u044E\u043A",septic:"\u0421\u0435\u043F\u0442\u0438\u043A\u0438",tree:"\u0414\u0435\u0440\u0435\u0432\u043E",shrub:"\u041A\u0443\u0449",forest:"\u041B\u0456\u0441",orchard:"\u0421\u0430\u0434\u043E\u043A",borderPlants:"\u041D\u0430\u0441\u0430\u0434\u0436\u0435\u043D\u043D\u044F",beds:"\u0413\u0440\u044F\u0434\u043A\u0438",flower:"\u041A\u043B\u0443\u043C\u0431\u0430",raised:"\u0412\u0438\u0441\u043E\u043A\u0430 \u0433\u0440\u044F\u0434\u043A\u0430",vine:"\u0428\u043F\u0430\u043B\u0435\u0440\u0430",compost:"\u041A\u043E\u043C\u043F\u043E\u0441\u0442",path:"\u0414\u043E\u0440\u0456\u0436\u043A\u0430 \u0437 \u043F\u043B\u0438\u0442\u043A\u0438",concrete:"\u0411\u0435\u0442\u043E\u043D\u043D\u0435 \u043F\u043E\u043A\u0440\u0438\u0442\u0442\u044F",parking:"\u041F\u0430\u0440\u043A\u043E\u0432\u043A\u0430",pond:"\u0421\u0442\u0430\u0432\u043E\u043A",dugout:"\u041A\u043E\u043F\u0430\u043D\u043A\u0430",pool:"\u0411\u0430\u0441\u0435\u0439\u043D",walk:"\u0414\u043E\u0440\u0456\u0436\u043A\u0430",road:"\u0414\u043E\u0440\u043E\u0433\u0430",parcel:"\u041C\u0435\u0436\u0430 \u0434\u0456\u043B\u044F\u043D\u043A\u0438",area:"\u041E\u0431\u043B\u0430\u0441\u0442\u044C",rect:"\u041F\u0440\u044F\u043C\u043E\u043A\u0443\u0442\u043D\u0438\u043A",circle:"\u041A\u043E\u043B\u043E",line:"\u041B\u0456\u043D\u0456\u044F",redline:"\u0427\u0435\u0440\u0432\u043E\u043D\u0430 \u043B\u0456\u043D\u0456\u044F",text:"\u0422\u0435\u043A\u0441\u0442"},sa=i=>i.toLocaleString("uk-UA",{maximumFractionDigits:4}),cs=i=>sa(i)+" \u043C";function LS(i){if(typeof i!="string"||!/^https?:\/\//i.test(i.trim()))return null;try{let e=new URL(i.trim());return e.hostname&&!e.username&&!e.password?e:null}catch{return null}}function yd(i,e,t={},n){let{kind:s,shape:r}=i,o=t.type?.(e)||_d.default[i.species]?.name||IS[s],a=typeof e.name=="string"&&e.name.trim()||o,l=[];if(r.type==="stroke"){let d=Uu(r.commands).reduce((u,f)=>u+f.reduce((p,x,m)=>m?p+x.distanceTo(f[m-1]):p,0),0);l.push(["\u0414\u043E\u0432\u0436\u0438\u043D\u0430",cs(+d.toFixed(2))]),(s==="walk"||s==="road")&&l.push(["\u0428\u0438\u0440\u0438\u043D\u0430",cs(r.width)]),s==="vine"&&l.push(["\u041A\u0443\u0449\u0456\u0432",String(r.count)])}else if(r.type==="polygon"){let h=0,d=0;r.points.forEach(([u,,f],p,x)=>{let[m,,g]=x[(p+1)%x.length];h+=u*g-f*m,d+=Math.hypot(u-m,f-g)}),l.push(["\u041F\u043B\u043E\u0449\u0430",sa(+Math.abs(h/2).toFixed(2))+" \u043C\xB2"],["\u041F\u0435\u0440\u0438\u043C\u0435\u0442\u0440",cs(+d.toFixed(2))])}else r.type==="circle"?l.push(["\u0414\u0456\u0430\u043C\u0435\u0442\u0440",cs(r.width)]):(l.push(["\u0420\u043E\u0437\u043C\u0456\u0440\u0438",sa(r.width)+" \xD7 "+cs(r.depth)]),r.type==="rectangle"&&l.push(["\u041F\u043B\u043E\u0449\u0430",sa(+(r.width*r.depth).toFixed(2))+" \u043C\xB2"]));if(i.heightM!==void 0?l.push(["\u0412\u0438\u0441\u043E\u0442\u0430",i.heightM.toLocaleString("uk-UA",{maximumSignificantDigits:15})+" \u043C"]):n&&["house","tree","shrub"].includes(s)&&l.push(["\u0423\u043C\u043E\u0432\u043D\u0430 \u0432\u0438\u0441\u043E\u0442\u0430",cs(+n.toFixed(2))]),s==="house"){let h=r.roof;l.push(["\u0414\u0430\u0445",Jm.default.types[h?.type??"gable"]]),h?.rise&&l.push(["\u041F\u0456\u0434\u0439\u043E\u043C \u0434\u0430\u0445\u0443",cs(h.rise)]),h&&l.push(["\u0412\u0438\u0441\u043E\u0442\u0430 \u043A\u0430\u0440\u043D\u0438\u0437\u0430",cs(h.eaves)])}let c=_d.default[i.species];return c?.light&&l.push(["\u0421\u0432\u0456\u0442\u043B\u043E",c.light],["\u0490\u0440\u0443\u043D\u0442",c.soil]),Number.isFinite(e.rotation)&&e.rotation&&l.push(["\u041F\u043E\u0432\u043E\u0440\u043E\u0442",sa(e.rotation)+"\xB0"]),{name:a,type:o,metrics:l,note:typeof e.note=="string"?e.note.trim():"",photo:(t.photoLink||LS)(e.photoUrl)}}function $m(i,e){let{shape:t,bounds:n,color:s}=i,r=document.createElement("canvas");r.width=Math.min(2048,Math.max(64,Math.ceil(t.width/t.depth*96))),r.height=96;let o=r.getContext("2d");o.font="600 76px Arial,sans-serif",o.textBaseline="middle",o.textAlign="center",o.lineWidth=7,o.strokeStyle="#ffffff",o.strokeText(e,r.width/2,49,r.width-6),o.fillStyle=s,o.fillText(e,r.width/2,49,r.width-6);let a=new qn(r);a.colorSpace=Rt;let l=new ft(new Rn(t.width,t.depth),new Gt({map:a,transparent:!0,depthWrite:!1}));return l.rotation.x=-Math.PI/2,l.position.set(n.center[0],.045,n.center[2]),l.renderOrder=1e6,l}function Tc(i,e,t){let n=null,s={capture:!0,signal:e},r=()=>{n=null},o=a=>Math.hypot(a.clientX-n.x,a.clientY-n.y)>n.tolerance;i.addEventListener("pointerdown",a=>{if(n||a.isPrimary===!1||a.button!==0||a.ctrlKey||a.metaKey||a.shiftKey)return r();n={id:a.pointerId,x:a.clientX,y:a.clientY,tolerance:a.pointerType==="touch"?7:4}},s),i.addEventListener("pointermove",a=>{n&&(a.pointerId!==n.id||o(a))&&r()},s),i.addEventListener("pointerup",a=>{if(!n||a.pointerId!==n.id||o(a))return r();r();let l=i.getBoundingClientRect(),c=(a.clientX-l.left)/l.width,h=(a.clientY-l.top)/l.height;c>=0&&c<=1&&h>=0&&h<=1&&t({x:c*2-1,y:1-h*2})},s);for(let a of["pointercancel","lostpointercapture","wheel"])i.addEventListener(a,r,s);return i.ownerDocument.defaultView.addEventListener("blur",r,{signal:e}),r}function wc(i){let e=new Map;return i.traverseVisible(t=>{t.userData.objectId&&e.set(t.userData.objectId,t);for(let n of t.userData.instances||[])e.set(n.objectId,t)}),e}function Qm(i,e,t){let n=new Di;n.params.Line.threshold=.035,n.setFromCamera(e,i);let s=wc(t.plot),r=null;for(let{object:o,instanceId:a}of n.intersectObjects([...new Set(s.values())],!0)){if(o.userData.instances)return o.userData.instances[a].objectId;let l=o;for(;l&&!l.userData.objectId;)l=l.parent;if(l){if(l.parent!==t.drawing)return l.userData.objectId;l.userData.area&&l.children[0]===o||(r??(r=l.userData.objectId))}}return r}function DS(i,e){let t=i.userData.instances,n=t.findIndex(a=>a.objectId===e);if(n<0)throw new Error("\u041D\u0435\u0432\u0456\u0434\u043E\u043C\u0438\u0439 \u043E\u0431\u2019\u0454\u043A\u0442 \u0433\u0440\u0443\u043F\u0438");i.boundingSphere||i.computeBoundingSphere();let s=new ft(i.geometry,i.material);s.castShadow=s.receiveShadow=!0,s.matrixAutoUpdate=!1,i.getMatrixAt(n,s.matrix),s.userData=t[n];let r=t.pop();if(i.count--,n<i.count){let a=new Qe;i.getMatrixAt(i.count,a),i.setMatrixAt(n,a),i.instanceMatrix.needsUpdate=!0,t[n]=r}i.parent.add(s),s.updateMatrixWorld(!0);let o=eg(s);return()=>{o(),s.removeFromParent(),t.push(r),t[n]=s.userData,i.setMatrixAt(n,s.matrix),i.instanceMatrix.needsUpdate=!0,i.count++}}function eg(i,e){if(i.userData.instances)return DS(i,e);let t=[];return i.traverse(n=>{if(!n.material)return;let s=n.material.clone();t.push([n,n.material]),s.emissive?(s.emissive.setHex(16753942),s.emissiveIntensity=.41):s.color.setHex(16755737),s.transparent&&(s.opacity=Math.min(1,s.opacity+.22)),n.material=s}),()=>{for(let[n,s]of t)n.material.dispose(),n.material=s}}function tg(i,e,t,n,s,r){let o=_=>i.getElementById(_),a=o("objectCard"),l=o("report"),c=o("objectQuery"),h,d,u,f=null,p,x=jm(o,(_,b)=>{p?.(),p=null,_!==b&&(_.parent.add(b),_.removeFromParent());let R=a.scrollTop,E=a.classList.contains("left"),U=a.classList.contains("high");M(f,null,!1),a.classList.toggle("left",E),a.classList.toggle("high",U),a.scrollTop=R,r()},s),m=new Map,g=_=>(m.has(_.id)||m.set(_.id,yd(_,u.get(_.id),e,h.heights.get(_.id))),m.get(_.id)),v=(_,b)=>{let R=document.createElement(_);return R.textContent=b,R};function M(_,b,R=!0){p?.(),p=null;let E=_&&wc(h.plot).get(_);f=E?_:null,R&&e.onSelect?.(f),a.hidden=!f,o("cardPhoto").removeAttribute("href"),t();let U=d.get(f),H=x.display(U,E);if(!f)return;let{name:N,type:K,metrics:$,note:ne,photo:B}=g(U);if(p=eg(E,_),o("cardTitle").textContent=N,o("cardKind").textContent=N===K?"\u041E\u0431\u2019\u0454\u043A\u0442 \u043F\u043B\u0430\u043D\u0443":K,o("cardColor").style.backgroundColor=U.color,o("cardNote").textContent=ne,o("cardNote").hidden=!ne,o("cardPhoto").hidden=!B,B&&(o("cardPhoto").href=B.href,o("photoHost").textContent=B.host),o("cardEdit").hidden=!e.onEdit,o("cardMetrics").replaceChildren(),E.userData.invalidContour)o("cardMetrics").append(v("dt","\u041A\u043E\u043D\u0442\u0443\u0440"),v("dd","\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0432\u0435\u0440\u0448\u0438\u043D\u0438"));else for(let[Z,z]of $)H&&["\u0414\u0430\u0445","\u041F\u0456\u0434\u0439\u043E\u043C \u0434\u0430\u0445\u0443","\u0412\u0438\u0441\u043E\u0442\u0430 \u043A\u0430\u0440\u043D\u0438\u0437\u0430"].includes(Z)||o("cardMetrics").append(v("dt",Z),v("dd",z));a.classList.toggle("left",b?.x>.22),a.classList.toggle("high",b?.y<-.03),a.scrollTop=0}function y(){let _=wc(h.plot);f&&!_.has(f)&&M(null),o("count").textContent="\u041E\u0431\u2019\u0454\u043A\u0442\u0438 \xB7 "+(h.drawing.visible?d.size:_.size),o("summary").hidden=!h.drawing.visible}function w(){let _=c.value.trim().toLocaleLowerCase("uk"),b=wc(h.plot),R=document.createDocumentFragment();for(let E of d.values()){if(!b.has(E.id))continue;let{type:U,name:H,metrics:N}=g(E);if(!(H+" "+U).toLocaleLowerCase("uk").includes(_))continue;let K=document.createElement("button");K.type="button",K.dataset.object=E.id,K.setAttribute("aria-current",String(f===E.id));let $=document.createElement("i");$.style.backgroundColor=E.color;let ne=v("span",H),B=(N[0][0]==="\u0414\u0456\u0430\u043C\u0435\u0442\u0440"?"\xD8 ":"")+N[0][1];ne.append(v("small",H===U?B:U+" \xB7 "+B)),K.append($,ne,v("b",f===E.id?"\u2713":"\u203A")),R.append(K)}R.childElementCount||R.append(v("p",_?"\u0417\u0431\u0456\u0433\u0456\u0432 \u043D\u0435\u043C\u0430\u0454":"\u041D\u0435\u043C\u0430\u0454 \u0432\u0438\u0434\u0438\u043C\u0438\u0445 \u043E\u0431\u2019\u0454\u043A\u0442\u0456\u0432")),o("objectList").replaceChildren(R)}o("stats").onclick=()=>{c.value="",o("summary").open=!1,w(),l.showModal(),o("objectList").scrollTop=0,o("objectList").querySelector("[aria-current=true]")?.scrollIntoView({block:"nearest"})},c.oninput=w,o("objectList").onclick=_=>{let b=_.target.closest("[data-object]");if(!b)return;l.close();let R=b.dataset.object;M(R,n(d.get(R))),o("cardClose").focus({preventScroll:!0})},o("cardClose").onclick=()=>{M(null),i.querySelector("canvas").focus({preventScroll:!0})},o("cardEdit").onclick=()=>e.onEdit?.(f);function S(){p?.(),p=null,f=null,a.hidden=!0,o("cardPhoto").removeAttribute("href"),x.clear(),m.clear(),o("objectList").replaceChildren()}return{choose:M,visibility:y,clear:S,load(_,b,R){h=_,u=R,d=new Map(b.objects.map(E=>[E.id,E])),y(),e.selected&&d.has(e.selected)&&M(e.selected,null,!1)}}}var Ur=(i,e,t)=>Math.max(e,Math.min(t,i)),NS=new Set(["house","base","shed","greenhouse"]),US=1.6;function OS(i,{sheet:e,objects:t}){if(!i||i.x<e.minX||i.x>e.maxX||i.z<e.minZ||i.z>e.maxZ)return"\u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044C \u043C\u0456\u0441\u0446\u0435 \u0432 \u043C\u0435\u0436\u0430\u0445 \u043F\u043B\u0430\u043D\u0443.";for(let{kind:n,bounds:s,shape:r}of t){if(!NS.has(n)||r.type!=="rectangle")continue;let o=i.x-s.center[0],a=i.z-s.center[2],l=(r.rotation||0)*Math.PI/180,c=Math.cos(l),h=Math.sin(l);if(Math.abs(o*c+a*h)<=r.width/2&&Math.abs(a*c-o*h)<=r.depth/2)return"\u0422\u0443\u0442 \u0441\u043F\u043E\u0440\u0443\u0434\u0430. \u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044C \u043C\u0456\u0441\u0446\u0435 \u043F\u043E\u0440\u044F\u0434 \u0456\u0437 \u043D\u0435\u044E."}return""}function FS(i,e,t){let n=t.x-e.x,s=t.z-e.z;return Math.hypot(n,s)<.01?!1:(i.position.set(e.x,US,e.z),i.rotation.set(0,Math.atan2(-n,-s),0,"YXZ"),i.zoom=1,i.updateProjectionMatrix(),!0)}function ng(i,e,t){let n=B=>i.getElementById(B),s=i.querySelector("main"),r=n("eyePad"),o=n("eyeMarker"),a=o.firstElementChild,l=n("orientNorth"),c=new Yn,h=new Ot(60,1,.035,1e3);c.rotation.x=-Math.PI/2;let d=null,u=null,f=null,p=null,x,m,g=new Map;function v(B,Z=!1){n("eyeHint").textContent=B,n("eyeHint").classList.toggle("error",Z)}function M(){s.classList.toggle("eye-active",!!u),s.classList.toggle("eye-view",u===h),r.hidden=n("eyeActions").hidden=n("eyeStatus").hidden=!u,n("eyeAgain").hidden=!f,o.hidden=!f||u!==c,l.disabled=u===c,l.title=u===h?"\u0414\u0438\u0432\u0438\u0442\u0438\u0441\u044F \u043D\u0430 \u043F\u0456\u0432\u043D\u0456\u0447":"\u0421\u043F\u0440\u044F\u043C\u0443\u0432\u0430\u0442\u0438 \u043F\u0456\u0432\u043D\u0456\u0447 \u0443\u0433\u043E\u0440\u0443",l.setAttribute("aria-label",l.title),n("eyeTitle").textContent=u===h?"\u0417 \u0440\u0456\u0432\u043D\u044F \u043E\u0447\u0435\u0439 \xB7 1,6 \u043C":f?"2 \u0437 2 \xB7 \u041D\u0430\u043F\u0440\u044F\u043C\u043E\u043A \u043F\u043E\u0433\u043B\u044F\u0434\u0443":"1 \u0437 2 \xB7 \u041C\u0456\u0441\u0446\u0435 \u043E\u0433\u043B\u044F\u0434\u0443",v(u===h?"\u041F\u043E\u0442\u044F\u0433\u043D\u0456\u0442\u044C \u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u043D\u044F \u0430\u0431\u043E \u043D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C \u0441\u0442\u0440\u0456\u043B\u043A\u0438, \u0449\u043E\u0431 \u043E\u0437\u0438\u0440\u043D\u0443\u0442\u0438\u0441\u044F.":f?"\u041D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C \u043D\u0430 \u043E\u0431\u2019\u0454\u043A\u0442 \u0430\u0431\u043E \u043C\u0456\u0441\u0446\u0435, \u043A\u0443\u0434\u0438 \u0445\u043E\u0447\u0435\u0442\u0435 \u0434\u0438\u0432\u0438\u0442\u0438\u0441\u044F.":"\u041D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C \u043D\u0430 \u043F\u043B\u0430\u043D\u0456 \u0442\u0430\u043C, \u0434\u0435 \u0445\u043E\u0447\u0435\u0442\u0435 \u0441\u0442\u0430\u0442\u0438."),u&&r.focus({preventScroll:!0}),t()}function y(){if(_(),x=r.clientWidth,m=r.clientHeight,!u||!x||!m)return;let{frame:B}=d,Z=x/m,z=Math.min(m*.26,x<=760?156:116),ie=Math.max(B.width/(Z*1.78),B.depth/(2-4*z/m));Object.assign(c,{left:-ie*Z,right:ie*Z,top:ie,bottom:-ie}),c.updateProjectionMatrix(),h.aspect=Z,h.fov=Math.min(88,Math.max(60,2*Math.atan(.5/Z)*180/Math.PI)),h.updateProjectionMatrix(),t()}function w(B,Z){d=B;let{frame:z}=d,ie=Math.hypot(z.width,z.depth);f=p=null,u=c,c.position.fromArray(z.center),c.position.y=Math.max(60,ie,Z+10),c.far=h.far=c.position.y+ie*2+100,c.zoom=1,M(),y()}function S(B=!0){u&&(_(),u=d=f=p=null,M(),B&&n("eyeStart").focus({preventScroll:!0}))}function _(){b();for(let B of g.keys())r.hasPointerCapture(B)&&r.releasePointerCapture(B);g.clear()}let b=Tc(r,e,B=>{if(u!==c)return;let Z=Dr(c,B);if(f){if(!Z||!FS(h,f,Z))return v("\u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044C \u043D\u0430\u043F\u0440\u044F\u043C\u043E\u043A \u0434\u0430\u043B\u0456 \u0432\u0456\u0434 \u043F\u043E\u0437\u043D\u0430\u0447\u043A\u0438.",!0);u=h}else{let z=OS(Z,d);if(z)return v(z,!0);f=Z,p=null}M()});n("eyeBack").onclick=()=>S(),n("eyeAgain").onclick=()=>{_(),u=c,f=p=null,M()};function R(){if(u===h){let B=50+50*Math.tan(h.rotation.x)*h.zoom/Math.tan(h.fov*Math.PI/360);s.style.setProperty("--horizon",Ur(B,0,100)+"%")}else if(f){let B=f.clone().project(c),Z=(1+B.x)*x/2,z=(1-B.y)*m/2;if(o.style.left=Z+"px",o.style.top=z+"px",a.hidden=!p,p){let ie=p.x-Z,ue=p.y-z;a.style.width=Math.min(90,Math.hypot(ie,ue))+"px",a.style.transform="rotate("+Math.atan2(ue,ie)+"rad)"}}n("plus").disabled=u.zoom>=U(),n("minus").disabled=u.zoom<=E()}let E=()=>u===c?1:.65,U=()=>u===c?Math.max(12,c.top):3;function H(B,Z,z=Z){let ie=be=>({x:2*be.x/x-1,y:1-2*be.y/m}),ue=u===c&&Z?Dr(c,ie(Z)):null;u.zoom=Ur(u.zoom*B,E(),U()),u.updateProjectionMatrix(),ue&&(c.position.add(ue.sub(Dr(c,ie(z)))),c.position.x=Ur(c.position.x,d.frame.minX,d.frame.maxX),c.position.z=Ur(c.position.z,d.frame.minZ,d.frame.maxZ)),t()}function N(B,Z){h.rotation.y+=B,h.rotation.x=Ur(h.rotation.x+Z,-1.38,1.38),t()}function K(B){let Z=r.getBoundingClientRect();return{x:B.clientX-Z.left,y:B.clientY-Z.top}}function $(){let[B,Z]=g.values();return Z?{x:(B.x+Z.x)/2,y:(B.y+Z.y)/2,span:Math.max(8,Math.hypot(Z.x-B.x,Z.y-B.y))}:B}r.addEventListener("pointerdown",B=>{B.button===0&&(r.setPointerCapture(B.pointerId),g.set(B.pointerId,K(B)))},{signal:e}),r.addEventListener("pointermove",B=>{let Z=K(B);if(!g.has(B.pointerId)){f&&u===c&&B.pointerType==="mouse"&&(p=Z,t());return}let z=$();g.set(B.pointerId,Z);let ie=$();if(g.size===2&&H(ie.span/z.span,z,ie),g.size===1)if(u===c)H(1,z,ie);else{let ue=2*Math.tan(h.fov*Math.PI/360)/(h.zoom*m);N((ie.x-z.x)*ue,(ie.y-z.y)*ue)}},{signal:e});for(let B of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(B,Z=>g.delete(Z.pointerId),{signal:e});r.addEventListener("pointerleave",()=>{p=null,u===c&&t()},{signal:e}),r.addEventListener("wheel",B=>{B.preventDefault();let Z=B.deltaY*(B.deltaMode===1?16:B.deltaMode===2?m:1);H(Math.exp(-Ur(Z,-500,500)*.0015),K(B))},{passive:!1,signal:e}),window.addEventListener("blur",_,{signal:e}),e.addEventListener("abort",_,{once:!0});function ne(B){let Z=Math.PI/24;if(B==="Escape"||B==="0")S();else if(B==="+"||B==="=")H(1.25);else if(B==="-")H(.8);else if(u===h&&B==="ArrowUp")N(0,Z);else if(u===h&&B==="ArrowDown")N(0,-Z);else if(u===h&&B==="ArrowLeft")N(Z,0);else if(u===h&&B==="ArrowRight")N(-Z,0);else return!1;return!0}return{start:w,exit:S,resize:y,draw:R,key:ne,changeZoom:H,north(){u===h&&(h.rotation.y=-d.north*Math.PI/180,t())},get camera(){return u},get azimuth(){return u===h?h.rotation.y:0}}}function BS(i,e){let{frame:t,sheet:n,northVector:s}=i,r=new bs,{plot:o,drawing:a,grid:l,summary:c,heights:h}=Pm(i,M=>$m(M,yd(M,e.get(M.id)).name));r.add(o,new wo(16776696,16773083,1.72));let d=Math.hypot(t.width,t.depth),u=0;for(let M of h.values())u=Math.max(u,M);let f=d/2+Math.max(10,u),p=new Cs(16774622,2.22);p.target.position.fromArray(t.center),p.position.set(-18*s[0],23,-18*s[2]).setLength(f*2).add(p.target.position),Object.assign(p.shadow.camera,{left:-f,right:f,bottom:-f,top:f,near:.1,far:f*4}),p.shadow.camera.updateProjectionMatrix(),p.shadow.mapSize.set(2048,2048),p.shadow.normalBias=.026,p.shadow.bias=-15e-5,r.add(p,p.target);let x=document.createElement("canvas"),m=600/Math.max(n.width,n.depth);x.width=Math.ceil(n.width*m)+160,x.height=Math.ceil(n.depth*m)+160;let g=x.getContext("2d");g.shadowColor="rgba(30,55,40,.28)",g.shadowBlur=46,g.fillRect(80,80,n.width*m,n.depth*m);let v=new ft(new Rn(x.width/m,x.height/m),new Gt({map:new qn(x),transparent:!0,depthWrite:!1}));return v.rotation.x=-Math.PI/2,v.position.y=-.8,v.renderOrder=-1,r.add(v),{scene:r,sun:p,grid:l,summary:c,plot:o,drawing:a,heights:h,tallest:u}}function ra(i){let e=new Set;i.traverse(t=>{t.isInstancedMesh&&e.add(t),t.geometry&&e.add(t.geometry),t.material&&e.add(t.material),t.material?.map&&e.add(t.material.map),t.shadow&&e.add(t.shadow)});for(let t of e)t.dispose()}var Or=i=>i.toLocaleString("uk-UA",{maximumFractionDigits:2});function kS(i,e,{drawing:t,summary:n,heights:s}){let{sheet:r,objects:o,name:a}=e,{models:l,parcels:c,surfaces:h,routes:d,outlines:u,flat:f,skipped:p}=n,x=t.children.reduce((H,N)=>H+(N.userData.area||0),0);i("reportName").textContent=a,i("projectName")&&(i("projectName").textContent=a,document.title=a+" \xB7 Le Dacha 3D"),i("widthLabel").textContent=Or(r.width)+" \u043C",i("depthLabel").textContent=Or(r.depth)+" \u043C";let m=Or(r.width)+" \xD7 "+Or(r.depth)+" \u043C";i("sheetSize").textContent=c.length?Or(x)+" \u043C\xB2":m,i("area").textContent=c.length?"\u0410\u0440\u043A\u0443\u0448 "+m:Or(r.width*r.depth)+" \u043C\xB2";let g=o.filter(H=>H.heightM!==void 0).length,v=g?g===s.size?"\u0412\u0438\u0441\u043E\u0442\u0438 \u0437\u0430\u0434\u0430\u043D\u043E":"\u0427\u0430\u0441\u0442\u0438\u043D\u0430 \u0432\u0438\u0441\u043E\u0442 \u0443\u043C\u043E\u0432\u043D\u0430":"\u0412\u0438\u0441\u043E\u0442\u0438 \u0443\u043C\u043E\u0432\u043D\u0456";i("caption").textContent=(c.length?"\u0421\u0443\u043C\u0430 \u043F\u043B\u043E\u0449 \u043A\u043E\u043D\u0442\u0443\u0440\u0456\u0432 \xB7 ":"")+v,i("count").textContent="\u041E\u0431\u2019\u0454\u043A\u0442\u0438 \xB7 "+o.length,i("shapeWarning").hidden=!u.length,i("shapeWarning").textContent=u.length?"\u041F\u043E\u043C\u0438\u043B\u043A\u0438 \u043A\u043E\u043D\u0442\u0443\u0440\u0456\u0432 ("+u.length+"). \u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u043B\u0438\u0448\u0435 \u043F\u043E\u043C\u0430\u0440\u0430\u043D\u0447\u0435\u0432\u0438\u0439 \u043E\u0431\u0440\u0438\u0441.":"",i("home").hidden=!o.some(H=>H.kind==="house");let M=new Set(l),y=o.filter(H=>Ko.has(H.kind)&&M.has(H.id)).length,w=o.filter(H=>H.kind==="house").length,S=o.filter(H=>H.kind==="tree").length,_=o.filter(H=>Ac.default[H.species]?.perennial).length,b=o.filter(H=>H.kind==="shrub").length,R=o.filter(H=>Ac.default[H.species]?.section==="\u041B\u0456\u0430\u043D\u0438").length,E=o.filter(H=>Ac.default[H.species]?.section==="\u0417\u043B\u0430\u043A\u0438").length;i("counts").replaceChildren();for(let[H,N]of[["\u041A\u043E\u043D\u0442\u0443\u0440\u0438 \u0434\u0456\u043B\u044F\u043D\u043E\u043A",c.length],["\u0411\u0443\u0434\u0438\u043D\u043A\u0438",w],["\u0406\u043D\u0448\u0456 \u0441\u043F\u043E\u0440\u0443\u0434\u0438 \u0439 \u043C\u0430\u043B\u0456 \u043E\u0431\u2019\u0454\u043A\u0442\u0438",l.length-w-S-b-y],["\u0414\u0435\u0440\u0435\u0432\u0430",S],["\u041A\u0443\u0449\u0456",b-_-R-E],..._?[["\u0411\u0430\u0433\u0430\u0442\u043E\u0440\u0456\u0447\u043D\u0438\u043A\u0438",_]]:[],...R?[["\u041B\u0456\u0430\u043D\u0438",R]]:[],...E?[["\u0417\u043B\u0430\u043A\u0438",E]]:[],["\u0421\u0430\u0434 \u0456 \u0433\u043E\u0440\u043E\u0434",y],["\u041F\u043E\u043A\u0440\u0438\u0442\u0442\u044F \u0439 \u0432\u043E\u0434\u043E\u0439\u043C\u0438",h.length],["\u0414\u043E\u0440\u0456\u0436\u043A\u0438 \u0442\u0430 \u0434\u043E\u0440\u043E\u0433\u0438",d.length],["\u041B\u0438\u0448\u0435 \u043E\u0431\u0440\u0438\u0441",u.length],["\u041F\u043B\u043E\u0441\u043A\u0456 \u043F\u0440\u043E\u0454\u043A\u0446\u0456\u0457",f.length],["\u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E",p.length],["\u0423\u0441\u044C\u043E\u0433\u043E",o.length]]){let K=document.createElement("dt"),$=document.createElement("dd");K.textContent=H,$.textContent=N,i("counts").append(K,$)}let U=o.filter(H=>H.kind==="text"&&p.includes(H.id)).length;i("omissions").hidden=!p.length&&!u.length,i("omissions").textContent=["\u0422\u0435\u043A\u0441\u0442\u043E\u0432\u0456 \u043F\u0456\u0434\u043F\u0438\u0441\u0438 \u2014 "+U,"\u0411\u0435\u0437 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0456\u0457 \u2014 "+(p.length-U)].filter((H,N)=>N?p.length>U:U).concat(u.length?["\u041F\u043E\u043C\u0430\u0440\u0430\u043D\u0447\u0435\u0432\u0456 \u043E\u0431\u0440\u0438\u0441\u0438 \u043F\u043E\u0437\u043D\u0430\u0447\u0430\u044E\u0442\u044C \u043A\u043E\u043D\u0442\u0443\u0440\u0438 \u0437 \u043F\u0435\u0440\u0435\u0442\u0438\u043D\u0430\u043C\u0438 \u0430\u0431\u043E \u0431\u0435\u0437 \u043F\u043B\u043E\u0449\u0456. \u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0457\u0445\u043D\u0456 \u0432\u0435\u0440\u0448\u0438\u043D\u0438 \u0432 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440\u0456."]:[]).join(". ")}function sg(i,e,t,n,s={}){let r=C=>i.getElementById(C),o=i.querySelector("canvas"),a=o.getContext("webgl2",{alpha:!0,antialias:!0});if(!a)throw new Error("WebGL 2 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439. \u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0430\u043F\u0430\u0440\u0430\u0442\u043D\u0435 \u043F\u0440\u0438\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044F \u0430\u0431\u043E \u0441\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0456\u043D\u0448\u0438\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440.");let l=new cc({canvas:o,context:a,alpha:!0,antialias:!0}),c=n?.shadows??!0;l.shadowMap.type=Ps,l.shadowMap.autoUpdate=!1;let h,d,u,f,p=!1,x=null,m=new Ot(30,1,.1,350),g=new Yn(-1,1,1,-1,.1,350),v=m,M=new fc(v,o);M.screenSpacePanning=!1,M.minDistance=5,M.minZoom=.5,M.maxPolarAngle=km;let y,w,S=0,_=!0,b=!1,R=new AbortController,E=new ResizeObserver(We),U=ng(i,R.signal,ue);function H(C){let L=new D().fromArray(C.bounds.center),F=L.clone().project(v);return Math.abs(F.x)<.9&&Math.abs(F.y)<.84&&Math.abs(F.z)<1?F:(_=!1,v.position.sub(M.target).add(L),M.target.copy(L),M.update(),{x:0,y:0})}let N=tg(i,s,ue,H,ra,()=>{l.shadowMap.needsUpdate=c}),K=Tc(o,R.signal,C=>{if(x)return x.probe(C,v,y,w);f&&!b&&N.choose(Qm(v,C,f),C)}),$=zm(o,M,R.signal,ue,()=>{_=!1}),ne;function B(){if(b)return ne;if(f&&!a.isContextLost()&&$.flush(),f&&y&&w){let C=_&&!p;ne=x?.view??Gu(M,u,C,f.grid.visible,c)}return b=!0,R.abort(),E.disconnect(),cancelAnimationFrame(S),M.dispose(),N.clear(),x&&ra(x.scene),f&&ra(f.scene),l.dispose(),a.isContextLost()||l.forceContextLoss(),ne}function Z(C){B(),t(C)}function z(C,L,F){let ae=new D(0,L.y,0).project(v);L.project(v),F.project(v);let se=Math.atan((L.y-F.y)*w/((F.x-L.x)*y)),O=-Math.sin(se),G=Math.cos(se),V=Math.sign(O*(L.x-ae.x)*y+G*(ae.y-L.y)*w),j=(L.x+1)*y/2+O*V*16,J=(1-L.y)*w/2+G*V*16;C.hidden=L.z>1||L.z<-1||j<18||j>y-18||J<22||J>w-22||J<100&&(j<175||j>y-120)||J>w-94&&(Math.abs(j-y/2)<154||j<390||j>y-142)||y<=760&&J>w-154&&j<325,C.style.transform="translate("+j+"px,"+J+"px) translate(-50%,-50%) rotate("+se+"rad)"}function ie(){if(b||a.isContextLost())return;$.flush(),S=0,v===m&&(m.near=Math.max(.1,M.getDistance()*.08),m.updateProjectionMatrix()),l.render(x?.scene||f.scene,U.camera||v);let C=U.camera?U.azimuth:M.getAzimuthalAngle(),L=h.north+C*180/Math.PI;if(r("north").style.transform="rotate("+L+"deg)",r("north").firstElementChild.style.transform="rotate("+-L+"deg)",U.camera)return U.draw();let F=M.getPolarAngle()<.001,ae=v.position.x>=M.target.x?u.maxX:u.minX,se=F||v.position.z<M.target.z?u.minZ:u.maxZ;z(r("widthLabel"),new D(0,-.78,se),new D(1,-.78,se)),z(r("depthLabel"),new D(ae,-.78,0),new D(ae,-.78,1)),r("above").setAttribute("aria-pressed",String(F&&v===g)),r("angle").setAttribute("aria-pressed",String(_&&!p&&v===m)),r("home").setAttribute("aria-pressed",String(_&&p));let O=v===g;r("plus").disabled=O?v.zoom>=M.maxZoom:M.getDistance()<=M.minDistance+1e-6,r("minus").disabled=O?v.zoom<=M.minZoom:M.getDistance()>=M.maxDistance-1e-6}function ue(){!S&&!b&&(S=requestAnimationFrame(()=>{try{ie()}catch{Z("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043E\u043D\u043E\u0432\u0438\u0442\u0438 3D-\u043C\u0430\u043A\u0435\u0442.")}}))}function be(C,L=!1){$.reset(),p=L;let F=L?h.objects.find(se=>se.kind==="house"):null,ae=F?F.bounds:d;if(_=!0,v=C?g:m,M.object=v,M.target.fromArray(ae.center),F&&(M.target.y=F.heightM===void 0?2.06:F.heightM/2),M.cursor.fromArray(d.center),v.zoom=1,C)v.position.set(0,Math.max(60,d.width,d.depth,f.tallest+10),1e-4).add(M.target);else{let se=F?F.shape.vertical?[1,.57,1.15]:[1.15,.57,-1]:[.54,.84,1];v.position.set(...se).normalize(),F?.shape.rotation&&v.position.applyAxisAngle(new D(0,1,0),-F.shape.rotation*Math.PI/180),v.position.add(M.target)}if(v.lookAt(M.target),v.updateProjectionMatrix(),v.updateMatrixWorld(),!C){let se=Math.tan(v.fov*Math.PI/360),O=1,G=v.quaternion.clone().invert(),V=F?.65:1,j=(J,le,de)=>{let q=new D(J,le,de).sub(M.target).applyQuaternion(G);O=Math.max(O,q.z+Math.abs(q.x)/(se*v.aspect*.92),q.z+Math.abs(q.y)/(se*.78))};for(let J of[ae.minX-V,ae.maxX+V])for(let le of[ae.minZ-V,ae.maxZ+V])j(J,F?0:-.8,le);for(let{id:J,bounds:le}of h.objects){let de=f.heights.get(J);if(!(!de||F&&J!==F.id))for(let q of[le.minX,le.maxX])for(let X of[le.minZ,le.maxZ])j(q,de,X)}v.position.sub(M.target).setLength(O).add(M.target)}M.update(),ue()}function We(){if(b)return;let C=o.clientWidth,L=o.clientHeight;if(!C||!L)return;(C!==y||L!==w)&&$.reset(),y=C,w=L;let F=y/w;l.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(36e5/(y*w)))),l.setSize(y,w,!1);let ae=Math.hypot(d.width,d.depth);M.maxTargetRadius=ae*.7,M.maxDistance=Math.max(180,6*(ae+Math.max(12,f.tallest))/Math.min(1,F)),m.far=g.far=M.maxDistance+2*ae+30,m.near=g.near=Math.max(.1,ae/5e3),m.aspect=F,m.updateProjectionMatrix();let se=i.querySelector(".info"),O=Math.min(Math.max(100,se.offsetTop+se.offsetHeight+10),w*.24),G=Math.max(d.width/(2*F*.85),d.depth/(2*(1-2*O/w)),1);M.maxZoom=Math.max(12,2*G/2.5),Object.assign(g,{left:-G*F,right:G*F,top:G,bottom:-G}),g.updateProjectionMatrix(),U.camera&&U.resize(),_?be(v===g,p):(M.update(),ue())}function ce(C){if(U.camera)return U.changeZoom(C?1.25:.8);_=!1,C?M.dollyIn(.8):M.dollyOut(.8)}function Me(C){c=C,f.sun.castShadow=C,l.shadowMap.enabled=C,l.shadowMap.needsUpdate=C,r("shadows").setAttribute("aria-pressed",String(C))}function Pe(C){f.drawing.visible=!C,i.querySelector("main").classList.toggle("objects-only",C),r("objectsOnly").setAttribute("aria-pressed",String(C)),r("objectsOnly").title=C?"\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u0440\u043E\u0437\u043C\u0456\u0442\u043A\u0443":"\u0421\u0445\u043E\u0432\u0430\u0442\u0438 \u0440\u043E\u0437\u043C\u0456\u0442\u043A\u0443 \u0442\u0430 \u043C\u0435\u0436\u0456",r("grid").disabled=C,r("grid").setAttribute("aria-pressed",String(!C&&f.grid.visible)),l.shadowMap.needsUpdate=c}r("terrainStart").onclick=()=>{x||U.camera||!h.survey||($.flush(),K(),x={...Om(h,r,ue),initial:_,focusHouse:p,view:Gu(M,u,_&&!p,f.grid.visible,c)},i.querySelector("main").classList.add("terrain-active"),r("terrainPanel").hidden=!1,r("terrainBack").focus({preventScroll:!0}),be(!0))};function Fe(C=!0){if(!x)return;$.reset(),K();let{view:L,scene:F}=x;ra(F),i.querySelector("main").classList.remove("terrain-active"),r("terrainPanel").hidden=!0,{focusHouse:p,initial:_}=x,x=null,C&&(M.object=v=L.overhead?g:m,_?be(L.overhead,p):Vu(M,u,L),r("terrainStart").focus({preventScroll:!0}),ue())}r("terrainBack").onclick=()=>Fe();function P({data:C,records:L}){let F=new Map(L.map(se=>[se.id,se])),ae=BS(C,F);Fe(!1),r("terrainStart").hidden=!C.survey,U.exit(!1),K(),N.clear(),ae.grid.visible=f?.grid.visible??n?.grid??!1,f&&ra(f.scene),f=ae,h=C,{frame:d,sheet:u}=C,Me(c),Pe(!1),kS(r,C,f),N.load(f,C,F),_=!0,p=!1,v=m,We()}r("eyeStart").onclick=()=>{$.flush(),$.reset(),K(),U.start(h,f.tallest)},r("orientNorth").onclick=()=>{if(U.camera)return U.north();_=!1,M.rotateLeft(M.getAzimuthalAngle()+h.north*Math.PI/180),ue()},i===document&&(r("open").onclick=()=>r("file").click(),r("file").onchange=async C=>{let L=C.target.files[0];if(L){C.target.value="",r("open").disabled=!0;try{let F=Cu(await L.text());b||P(F)}catch{r("problem").showModal()}finally{r("open").disabled=b}}},r("reset").onclick=()=>{Fe(!1),U.exit(!1),be(!1)}),r("home").onclick=()=>be(!1,!0),M.addEventListener("start",()=>{_=!1}),M.addEventListener("change",ue),r("minus").onclick=()=>ce(!1),r("plus").onclick=()=>ce(!0),r("angle").onclick=()=>be(!1),r("above").onclick=()=>be(!0),r("objectsOnly").onclick=()=>{Pe(f.drawing.visible),N.visibility(),ue()},r("shadows").onclick=()=>{Me(!c),ue()},r("grid").onclick=()=>{let{grid:C}=f;C.visible=!C.visible,r("grid").setAttribute("aria-pressed",String(C.visible)),ue()},window.addEventListener("keydown",C=>{!U.camera&&!x||C.defaultPrevented||C.ctrlKey||C.metaKey||C.altKey||i.querySelector("dialog[open]")||document.querySelector("dialog[open],#menu:not([hidden])")||(x?C.key==="Escape":U.key(C.key))&&(x&&Fe(),C.preventDefault(),C.stopPropagation())},{capture:!0,signal:R.signal}),window.addEventListener("keydown",C=>{if(U.camera||b||$.active||C.defaultPrevented||C.ctrlKey||C.metaKey||C.altKey||i.activeElement?.matches("input,textarea,select,[contenteditable]")||i.querySelector("dialog[open]")||document.querySelector("dialog[open]")||document.querySelector("#menu:not([hidden])")||C.target.matches?.("input,textarea,select,[contenteditable]"))return;let L=Math.PI/24;switch(C.key){case"0":be(!1);break;case"=":case"+":ce(!0);break;case"-":ce(!1);break;case"ArrowLeft":_=!1,M.rotateLeft(L);break;case"ArrowRight":_=!1,M.rotateLeft(-L);break;case"ArrowUp":_=!1,M.rotateUp(L);break;case"ArrowDown":_=!1,M.rotateUp(-L);break;default:return}C.preventDefault()},{signal:R.signal}),o.addEventListener("webglcontextlost",C=>{C.preventDefault(),Z("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0432\u0442\u0440\u0430\u0442\u0438\u0432 \u0433\u0440\u0430\u0444\u0456\u0447\u043D\u0438\u0439 \u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442.")},{signal:R.signal});try{if(P(e),n&&(n.preset?be(n.overhead):(_=!1,M.object=v=n.overhead?g:m,Vu(M,u,n))),cancelAnimationFrame(S),ie(),a.isContextLost())throw new Error("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u043F\u0435\u0440\u0448\u0438\u0439 \u043A\u0430\u0434\u0440.");return i.querySelector(".toolbar").hidden=!1,E.observe(o),B}catch(C){throw B(),C}}function zS(i,e,t,n,s){let r=i.shadowRoot||i.attachShadow({mode:"open"});r.innerHTML=`<style>:root,:host{font:14px -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;color:#213d30;--green:#216549;--edge:clamp(14px,2.25vw,36px)}
*{box-sizing:border-box}
[hidden]{display:none!important}
body{margin:0;height:100vh;height:100dvh;display:flex;flex-direction:column;overflow:hidden}
header,.brand,button,.toolbar,.views,.zoom{display:flex;align-items:center}
header{padding:0 var(--edge);height:72px;flex:none;border-bottom:1px solid #d9dfda}
.brand{font-weight:700;font-size:22px;letter-spacing:-.9px;gap:10px;color:#193f30}
.title{border-left:1px solid #d9dfda;margin-left:22px;padding-left:22px;line-height:24px;font-size:15px;font-weight:550}
.tag{background:#e5f2e9;color:#216549;padding:4px 8px;border-radius:6px;font-weight:650;font-size:12px;margin-left:10px}
button{border:0;border-radius:9px;background:transparent;justify-content:center;color:inherit;font:inherit;font-weight:550;gap:8px;height:42px;min-width:42px;cursor:pointer;touch-action:manipulation}
button:disabled{opacity:.45;cursor:default}
@media(hover:hover){button:enabled:hover{background:#edf3ef}}
:focus-visible{outline:2px solid #69a08a;outline-offset:1px}
button svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#reset{margin-left:10px;border:1px solid #d7dfd9;padding:0 14px}
#help{margin:0 -8px 0 12px}
#help svg{width:22px;height:22px}
main{flex:1;min-height:0;position:relative;isolation:isolate;overflow:hidden;user-select:none;background:radial-gradient(ellipse at 48% 42%,#fcfdf9,#edf2ed 92%)}
canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}
canvas:active{cursor:grabbing}
canvas:focus-visible{outline-offset:-3px}
body:not(.ready) :is(canvas,.info,.compass,.dimension){visibility:hidden}
.info,.compass,.dimension{position:absolute;pointer-events:none}
.info{top:var(--edge);left:var(--edge);color:#587064}
.info strong{font-size:19px;font-weight:650;letter-spacing:-.45px;color:#213d30}
.info>span{border-left:1px solid #bccbc1;margin-left:11px;padding-left:11px}
.info p{margin:6px 0;font-size:13px}
.compass{pointer-events:auto;padding:0;right:var(--edge);top:var(--edge);width:76px;height:76px;border:1px solid #c8d4cb;border-radius:50%;background:#ffffff85}
#north{position:relative;width:100%;height:100%;text-align:center}
#north b{position:absolute;top:4px;left:0;width:100%;font-size:12px}
#north svg{height:auto;stroke:none;position:absolute;top:22px;left:calc(50% - 11px);width:22px}
.dimension{left:0;top:0;font-size:14px;font-weight:600;color:#466051;white-space:nowrap;text-shadow:0 0 3px white}
.toolbar{position:absolute;bottom:max(var(--edge),env(safe-area-inset-bottom));left:var(--edge);right:var(--edge);justify-content:space-between;pointer-events:none}
.float{background:#fff;box-shadow:0 3px 12px #223b2910,0 1px 3px #223b290a;border:1px solid #d7dfd9;border-radius:13px;pointer-events:auto}
#grid{width:50px;height:50px}
.layers,.displayOptions{display:flex;gap:8px}
.displayOptions button{height:50px;padding:0 14px;white-space:nowrap}
.displayOptions [aria-pressed=true]{border-color:var(--green)}
.objects-only :is(.dimension,#sheetSize,#area,#caption){display:none}
main.objects-only .info{padding:0;background:none;border:0;box-shadow:none}
.objects-only .shortcuts{margin:0}
.views{padding:4px;gap:3px;position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap}
.views button{padding:0 18px}
button[aria-pressed=true],button[aria-pressed=true]:enabled:hover,dialog button,#status button{color:white;background:var(--green)}
.zoom{padding:3px}
.zoom:before{content:"";width:1px;height:19px;background:#dfe7e0;order:1}
#plus{order:2}
dialog,#status{padding:25px;border-radius:16px;border:1px solid #dbe4de;box-shadow:0 10px 44px #15382c19;width:min(386px,92%);color:inherit;background:white;line-height:1.5}
#status{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center}
dialog::backdrop{background:#112c2445}
h1,h2{font-size:20px;margin:0}
dt{margin-top:15px;font-weight:650}
dd{margin:2px 0;color:#50655a}
dialog button,#status button{width:100%;margin-top:20px}
dialog button:enabled:hover,#status button:enabled:hover{background:#194e39}
@media(max-width:700px),(max-height:530px){
  header{height:58px}.title{display:none}.brand{font-size:19px;gap:7px}.brand img{width:30px}
  #reset{padding:0;border:none}#reset span{display:none}#help{margin-left:0}
  .info strong{font-size:16px}.info p,.dimension{font-size:12px}
  .compass{transform:scale(.8);transform-origin:top right}
  .views button{padding:0 10px}.views{position:static;transform:none}
}
@media(max-width:480px){
  .views button svg{display:none}.views button{font-size:13px}
  .toolbar{left:10px;right:10px}.zoom button{min-width:38px}
}
@media(max-width:376px){.views button{padding:0 5px}.zoom{flex-direction:column-reverse}.zoom:before{width:18px;height:1px}.toolbar{align-items:end}}
@media(max-width:1050px){
  .views{position:static;transform:none}
  .displayOptions button{font-size:13px;padding:0 11px}
}
@media(max-width:760px){
  .displayOptions{position:absolute;bottom:calc(100% + 8px);left:0}
  .displayOptions button{height:44px}
}
.title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
header>*:not(.title){flex-shrink:0}
#open{margin-left:auto;background:var(--green);color:white;padding:0 15px}
#open:hover{background:#194e39}
.tag{margin-right:14px}
.info{max-width:min(370px,calc(100% - 98px));text-shadow:0 1px 4px #fff,0 0 10px #fff}
.shortcuts{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}
.shortcuts button{font-size:13px;height:38px;padding:0 11px;border-radius:10px;gap:5px;color:#235740}
.shortcuts button[aria-pressed=true]{color:white}
.shortcuts svg{width:16px;height:16px}
#report p{color:#50655a;overflow-wrap:anywhere;margin:10px 0 0}
#reportName{font-weight:600}
#counts{display:grid;grid-template-columns:1fr auto;gap:8px 15px;border-block:1px solid #dfe7e0;padding:16px 0}
#counts dt,#counts dd{margin:0;font-weight:500}
#counts dd{text-align:right;font-weight:700}
#counts dt:last-of-type{font-weight:700}
@media(max-width:840px){
  #reset{border:0;padding:0;margin:0}#reset span{display:none}#help{margin-left:0}
  .info{max-width:calc(100% - 100px)}
  .info strong{font-size:16px}.info>span{font-size:13px}
  #open{padding:0 10px;font-size:13px}
}
@media(max-width:560px){
  #open svg{display:none}
  .brand{font-size:17px;gap:4px}.brand img{width:26px}
  .tag{margin:0 6px;padding:3px 5px}
  .info>span{margin-left:6px;padding-left:6px}
  .shortcuts button{padding:0 9px;font-size:12px}
}
@media(max-width:385px){#open span{display:none}#open svg{display:block}}
@media(max-height:500px){.info p{display:none}.shortcuts{margin-top:4px}}
.info{background:#ffffffeb;border:1px solid #dae4db;border-radius:15px;padding:12px 14px;box-shadow:0 2px 10px #153f2010;text-shadow:none}
.info p{font-size:12px}
#shapeWarning{max-width:270px;margin:6px 0;padding:6px 9px;border-radius:8px;background:#fff0d8;color:#87420c;font-size:12px;line-height:1.35}
@media(max-width:560px),(max-height:500px){
  .info{padding:9px;max-width:calc(100% - 85px)}
  .info strong,.info>span{font-size:13px}
  .info p{font-size:11px}
  .shortcuts{gap:4px;margin-top:6px}
  .shortcuts button{padding:0 6px;gap:3px;height:36px}
}

/* Embedded in the editor, the host supplies the viewport and header. */
:host{display:flex;flex-direction:column;user-select:none;touch-action:none}
:host main{height:100%}
:host #status{display:none}

/* Read-only object inspector. Leave the camera controls accessible. */
#objectCard,#report{color:#203c30;overflow-wrap:anywhere;overscroll-behavior:contain}
#objectCard{
  position:absolute;right:var(--edge);bottom:calc(var(--edge) + 66px);
  width:min(294px,calc(100% - 2*var(--edge)));max-height:calc(100% - 180px);
  overflow:auto;touch-action:pan-y;padding:17px 18px 16px;border-radius:16px;
  background:#fffffff7;box-shadow:0 8px 34px #173f2921,0 2px 5px #173f290a
}
@media(min-width:761px) and (min-height:531px){
  #objectCard.left{left:var(--edge);right:auto;max-height:calc(100% - 244px)}
}
#objectCard h2{font-size:19px;line-height:1.22;margin:6px 20px 0 0}
#cardClose,#reportClose{
  position:absolute;top:6px;right:6px;margin:0;width:38px;min-width:38px;
  height:38px;background:transparent;color:#4b6559
}
#reportClose:hover,#cardClose:hover{background:#eef4f0}
.cardMeta{display:flex;align-items:center;gap:8px;font-size:12px;color:#547063;padding-right:27px}
#cardColor,#objectList i{display:block;flex:none;border-radius:50%;width:12px;height:12px;box-shadow:inset 0 0 0 1px #0001}
#cardMetrics{display:grid;grid-template-columns:auto 1fr;gap:8px 12px;border-top:1px solid #e0e6df;padding:12px 0 0;margin:13px 0 0;font-size:13px}
#cardMetrics dt,#cardMetrics dd{margin:0;color:#53695c;font-weight:400}
#cardMetrics dd{text-align:right;color:#1d3929;font-weight:600;font-variant-numeric:tabular-nums}
#cardNote{white-space:pre-line;user-select:text;color:#405c4e;font-size:14px;line-height:1.45;margin:12px 0 0}
#cardPhoto,#cardEdit{margin-top:12px;display:flex;align-items:center;border-radius:9px;gap:9px;color:var(--green);font-weight:600}
#cardPhoto{text-decoration:none;border:1px solid #d5e5db;padding:9px 10px;font-size:13px}
#cardPhoto svg{flex:none;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}
#cardPhoto span{flex:1;min-width:0}
#cardPhoto small{display:block;font-weight:400;color:#637568;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;margin-top:2px}
#cardPhoto:hover{background:#eff6f2}
#cardEdit{width:100%;background:var(--green);color:white}
#cardEdit:hover{background:#174d37}
#report{width:min(430px,94%);max-height:min(86dvh,710px);padding:21px 20px;touch-action:pan-y}
#report form{padding-right:30px}
#reportName{font-size:13px;margin:3px 0 14px!important}
#objectQuery{color:inherit;background:#f6f9f6;border:1px solid #d6e2d8;border-radius:10px;width:100%;height:42px;padding:0 12px;font:inherit}
#objectList{overflow:auto;max-height:min(44dvh,390px);margin:10px -6px 2px;padding:2px;touch-action:pan-y}
#objectList button{justify-content:flex-start;text-align:left;color:#223d30;background:transparent;margin:0;padding:8px 10px;gap:12px;height:auto;min-height:54px}
#objectList button:hover,#objectList button[aria-current=true]{background:#e9f4ed;color:var(--green)}
#objectList button span{min-width:0;flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#objectList small{display:block;color:#617568;font-weight:400;margin-top:4px;font-size:12px}
#objectList b{font-size:18px;color:#508366;font-weight:500}
#summary{border-top:1px solid #e1e8e2;margin-top:10px;font-size:13px}
#summary summary{padding-top:14px;cursor:pointer;font-weight:600;color:var(--green)}
@media(max-width:760px){
  #objectCard{bottom:calc(var(--edge) + 118px);max-height:min(42%,340px);right:var(--edge);padding:13px 15px}
  #objectCard h2{font-size:17px}
  @media(min-height:531px){
    #objectCard.high{top:calc(var(--edge) + 124px);bottom:auto;max-height:calc(50% - 132px)}
    .objects-only #objectCard.high{top:calc(var(--edge) + 68px);max-height:calc(50% - 80px)}
  }
  #cardMetrics{margin-top:10px;padding-top:10px;gap:5px}
  #objectQuery{font-size:16px}
}
@media(max-height:530px){
  #objectCard{top:var(--edge);right:calc(var(--edge) + 66px);max-height:calc(100% - 94px);bottom:auto;width:min(245px,45%)}
}

/* Eye-level placement and view share the regular zoom and display controls. */
@media(min-width:841px){.info{max-width:min(434px,calc(100% - 118px))}}
@media(max-width:560px){.info{max-width:calc(100% - 96px)}}
.eye-active :is(.info,.dimension,#objectCard){visibility:hidden}
.eye-active .views:not(#eyeActions){display:none}
#eyePad{position:absolute;inset:0;touch-action:none;cursor:crosshair;overflow:hidden;outline-offset:-3px}
.eye-view{background:linear-gradient(#99cde9 0%,#eef7fa var(--horizon),#dce6d1 var(--horizon),#c4d7ae 100%)}
.eye-view #eyePad{cursor:grab}
.eye-view #eyePad:active{cursor:grabbing}
#eyeMarker{position:absolute;pointer-events:none;border:3px solid white;background:var(--green);width:19px;height:19px;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 7px #23674d38,0 1px 6px #123d2c88}
#eyeMarker span{position:absolute;left:50%;top:50%;height:3px;transform-origin:left center;background:white;box-shadow:0 0 0 1px var(--green)}
#eyeMarker span:after{content:"";position:absolute;right:-2px;top:-4px;width:9px;height:9px;border:solid var(--green);border-width:3px 3px 0 0;transform:rotate(45deg)}
#eyeStatus{position:absolute;top:var(--edge);left:var(--edge);pointer-events:none;padding:12px 15px;line-height:1.4;max-width:min(355px,calc(100% - 114px));background:#ffffffef}
#eyeStatus strong{color:var(--green);font-size:15px}
#eyeHint{font-size:13px;color:#465a50;margin-top:3px}
#eyeHint.error{color:#984018}
#eyeBack{background:var(--green);color:white}
#eyeBack:hover{background:#174a35}
@media(max-width:560px),(max-height:500px){
  #eyeStatus{padding:8px 10px;max-width:calc(100% - 96px)}
  #eyeHint{font-size:12px}
  #eyeTitle{font-size:13px}
}

.terrain-active :is(.info,.dimension,.layers,#objectCard){visibility:hidden}
.terrain-active .displayOptions{display:none}
#terrainPanel{
  position:absolute;left:var(--edge);top:var(--edge);width:min(308px,calc(100% - 104px));
  padding:8px 15px 12px;color:#50685e;font-size:13px;line-height:1.55;
  max-height:calc(100% - 106px);overflow:auto;touch-action:pan-y
}
#terrainPanel>div:first-child,#terrainScale>div:first-child{display:flex;align-items:center;justify-content:space-between;gap:10px}
#terrainPanel strong{font-size:18px;color:#213d30}
#terrainBack{background:#edf5ef;color:var(--green);height:36px;padding:0 10px;gap:4px}
#terrainStats{font-weight:600;color:#213d30;margin-top:5px}
#terrainScale{font-variant-numeric:tabular-nums;margin:5px 0}
.terrainKey{font-size:12px}
#terrainRamp{height:9px;border-radius:6px;flex:1}
#terrainReading:not(:empty){margin-top:8px;border-top:1px solid #dce7df;padding-top:7px;font-weight:550;color:#205b45}
@media(max-width:560px),(max-height:500px){
  #terrainPanel{font-size:12px;line-height:1.4;padding:6px 10px 9px}
  #terrainPanel strong{font-size:16px}
  #terrainBack{padding:0 6px}
}

#housePreview{margin-top:12px;padding-top:11px;border-top:1px solid #e0e6df}
.houseActions{display:flex;gap:6px}
#housePreview button{height:38px;font-size:13px;color:var(--green);background:#edf5ef;padding:0 10px;gap:6px}
#houseOpen{flex:1}
#housePreview button:hover{background:#deeee2}
#houseStatus{margin-top:6px;line-height:1.4;font-size:12px;color:#516c5d;overflow-wrap:anywhere}
#houseStatus.error{color:#9c4324}
#housePreview #houseRestore{width:100%;margin-top:5px;border:1px solid #d5e5db;background:transparent}
#housePreview #houseRestore:hover{background:#eff6f2}
</style><main>
    <canvas tabindex="0" aria-label="\u041C\u0430\u043A\u0435\u0442 \u0434\u0456\u043B\u044F\u043D\u043A\u0438. \u0421\u0442\u0440\u0456\u043B\u043A\u0438 \u043E\u0431\u0435\u0440\u0442\u0430\u044E\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443, \u043F\u043B\u044E\u0441 \u0456 \u043C\u0456\u043D\u0443\u0441 \u0437\u043C\u0456\u043D\u044E\u044E\u0442\u044C \u043C\u0430\u0441\u0448\u0442\u0430\u0431, \u043D\u0443\u043B\u044C \u0441\u043A\u0438\u0434\u0430\u0454 \u0440\u0430\u043A\u0443\u0440\u0441."></canvas>
    <div id="eyePad" hidden tabindex="0" aria-label="\u0412\u0438\u0431\u0456\u0440 \u0442\u043E\u0447\u043A\u0438 \u0442\u0430 \u043D\u0430\u043F\u0440\u044F\u043C\u043A\u0443 \u043F\u043E\u0433\u043B\u044F\u0434\u0443" aria-describedby="eyeHint">
      <div id="eyeMarker" hidden><span></span></div>
    </div>
    <div id="eyeStatus" class="float" hidden>
      <strong id="eyeTitle"></strong>
      <div id="eyeHint" role="status"></div>
    </div>
    <div class="info">
      <strong id="sheetSize"></strong><span id="area"></span>
      <p id="caption"></p>
      <div id="shapeWarning" role="status" hidden></div>
      <div class="shortcuts">
        <button id="stats" class="float" aria-haspopup="dialog"><span id="count"></span>
          <svg viewBox="0 0 24 24"><path d="m10 6 6 6-6 6"/></svg>
        </button>
        <button id="home" class="float" title="\u0414\u043E \u0431\u0443\u0434\u0438\u043D\u043A\u0443" hidden>
          <svg viewBox="0 0 24 24"><path d="M3 10 12 3l9 7v10h-7v-7h-4v7H3z"/></svg>\u0414\u043E \u0431\u0443\u0434\u0438\u043D\u043A\u0443
        </button>
        <button id="eyeStart" class="float" title="\u0412\u0438\u0431\u0440\u0430\u0442\u0438 \u043C\u0456\u0441\u0446\u0435 \u0442\u0430 \u043D\u0430\u043F\u0440\u044F\u043C\u043E\u043A \u043F\u043E\u0433\u043B\u044F\u0434\u0443">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>\u0417 \u0440\u0456\u0432\u043D\u044F \u043E\u0447\u0435\u0439
        </button>
        <button id="terrainStart" class="float" hidden>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 19 7-13 5 9 3-6 5 10H2Zm4-7 3 1 3-1"/></svg>\u0420\u0435\u043B\u044C\u0454\u0444
        </button>
      </div>
    </div>
    <section id="terrainPanel" class="float" hidden aria-label="\u041F\u0440\u043E\u0431\u043D\u0438\u0439 \u0440\u0435\u043B\u044C\u0454\u0444">
      <div><strong>\u0420\u0435\u043B\u044C\u0454\u0444</strong><button id="terrainBack" title="\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438\u0441\u044F \u0434\u043E \u043E\u0433\u043B\u044F\u0434\u0443 (Esc)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>\u0414\u043E \u043C\u0430\u043A\u0435\u0442\u0430</button></div>
      <div id="terrainStats"></div>
      <div id="terrainScale">
        <div><span id="terrainLow"></span><i id="terrainRamp"></i><span id="terrainHigh"></span></div>
        <div class="terrainKey">\u041A\u043E\u043B\u0456\u0440 \u2014 \u043E\u0446\u0456\u043D\u043A\u0430, \u0441\u0456\u0440\u0435 \u2014 \u0431\u0435\u0437 \u0434\u0430\u043D\u0438\u0445</div>
      </div>
      <div id="terrainMarks"></div>
      <div id="terrainCheck" title="\u041A\u043E\u0436\u043D\u0443 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0443 \u0442\u043E\u0447\u043A\u0443 \u043F\u043E \u0447\u0435\u0440\u0437\u0456 \u0432\u0438\u043B\u0443\u0447\u0435\u043D\u043E \u0437 \u0440\u043E\u0437\u0440\u0430\u0445\u0443\u043D\u043A\u0443. \u0426\u0435 \u0432\u043D\u0443\u0442\u0440\u0456\u0448\u043D\u044F \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u043A\u0430."></div>
      <div id="terrainReading" role="status"></div>
    </section>
    <button class="compass" id="orientNorth" aria-label="\u0421\u043F\u0440\u044F\u043C\u0443\u0432\u0430\u0442\u0438 \u043F\u0456\u0432\u043D\u0456\u0447 \u0443\u0433\u043E\u0440\u0443" title="\u0421\u043F\u0440\u044F\u043C\u0443\u0432\u0430\u0442\u0438 \u043F\u0456\u0432\u043D\u0456\u0447 \u0443\u0433\u043E\u0440\u0443">
      <span id="north"><b>\u041F\u043D</b><svg viewBox="0 0 28 42"><path fill="#226247" d="M14 0 26 39 14 30Z"/><path fill="#80ad75" d="M14 0 2 39 14 30Z"/></svg></span>
    </button>
    <div class="dimension" id="widthLabel">30 \u043C</div>
    <div class="dimension" id="depthLabel">20 \u043C</div>
    <div class="toolbar" hidden>
      <div class="layers">
        <button id="grid" class="float" aria-pressed="false" aria-label="\u0421\u0456\u0442\u043A\u0430 1 \u043C" title="\u0421\u0456\u0442\u043A\u0430 1 \u043C">
          <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18m6-18v18M3 9h18M3 15h18"/></svg>
        </button>
        <div class="displayOptions">
          <button id="objectsOnly" class="float" aria-pressed="false">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/></svg>
            \u041B\u0438\u0448\u0435 \u043E\u0431\u2019\u0454\u043A\u0442\u0438
          </button>
          <button id="shadows" class="float" aria-pressed="true" title="\u0422\u0456\u043D\u0456 \u043F\u0430\u0434\u0430\u044E\u0442\u044C \u043D\u0430 \u043F\u0456\u0432\u043D\u0456\u0447. \u0414\u043E\u0432\u0436\u0438\u043D\u0430 \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u043D\u0430, \u0431\u0435\u0437 \u0443\u0440\u0430\u0445\u0443\u0432\u0430\u043D\u043D\u044F \u0434\u0430\u0442\u0438 \u0439 \u0447\u0430\u0441\u0443.">
            <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
            \u0423\u043C\u043E\u0432\u043D\u0456 \u0442\u0456\u043D\u0456
          </button>
        </div>
      </div>
      <div class="float views">
        <button id="angle" aria-pressed="true" title="\u0412\u043C\u0456\u0441\u0442\u0438\u0442\u0438 \u0432\u0441\u044E \u0434\u0456\u043B\u044F\u043D\u043A\u0443 \u043F\u0456\u0434 \u043A\u0443\u0442\u043E\u043C (0)"><svg viewBox="0 0 24 24"><path d="m12 2 9 5v10l-9 5-9-5V7Zm0 20V12l9-5m-9 5L3 7"/></svg>\u0423\u0441\u044F \u0434\u0456\u043B\u044F\u043D\u043A\u0430</button>
        <button id="above" aria-pressed="false"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 14h8V3m0 6h10"/></svg>\u0417\u0433\u043E\u0440\u0438</button>
      </div>
      <div class="float views" id="eyeActions" hidden>
        <button id="eyeBack"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7"/></svg>\u0414\u043E \u043E\u0433\u043B\u044F\u0434\u0443</button>
        <button id="eyeAgain" hidden>\u0406\u043D\u0448\u0430 \u0442\u043E\u0447\u043A\u0430</button>
      </div>
      <div class="float zoom">
        <button id="minus" aria-label="\u0412\u0456\u0434\u0434\u0430\u043B\u0438\u0442\u0438" title="\u0412\u0456\u0434\u0434\u0430\u043B\u0438\u0442\u0438 (\u2212)"><svg viewBox="0 0 24 24"><path d="M5 12H19"/></svg></button>
        <button id="plus" aria-label="\u041D\u0430\u0431\u043B\u0438\u0437\u0438\u0442\u0438" title="\u041D\u0430\u0431\u043B\u0438\u0437\u0438\u0442\u0438 (+)"><svg viewBox="0 0 24 24"><path d="M5 12H19M12 5V19"/></svg></button>
      </div>
    </div>
    <section class="float" id="objectCard" aria-labelledby="cardTitle" hidden>
      <button id="cardClose" aria-label="\u0417\u043D\u044F\u0442\u0438 \u0432\u0438\u0431\u0456\u0440" title="\u0417\u043D\u044F\u0442\u0438 \u0432\u0438\u0431\u0456\u0440">
        <svg viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg>
      </button>
      <div class="cardMeta"><i id="cardColor"></i><span id="cardKind"></span></div>
      <h2 id="cardTitle" aria-live="polite"></h2>
      <dl id="cardMetrics"></dl>
      <div id="housePreview" hidden>
        <div class="houseActions">
          <button id="houseOpen"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 16V3m-5 5 5-5 5 5M4 14v6h16v-6"/></svg><span>\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 GLB</span></button>
          <button id="houseTurn" hidden title="\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u043C\u043E\u0434\u0435\u043B\u044C \u0437\u0430 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A\u043E\u0432\u043E\u044E \u0441\u0442\u0440\u0456\u043B\u043A\u043E\u044E \u043D\u0430 90\xB0" aria-label="\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u043C\u043E\u0434\u0435\u043B\u044C \u043D\u0430 90\xB0">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10a8 8 0 1 0 0 5M20 4v6h-6"/></svg>90\xB0
          </button>
        </div>
        <input id="houseFile" type="file" accept=".glb,model/gltf-binary" hidden>
        <div id="houseStatus" role="status"></div>
        <button id="houseRestore" hidden>\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438 \u0442\u0438\u043F\u043E\u0432\u0443 \u043C\u043E\u0434\u0435\u043B\u044C</button>
      </div>
      <p id="cardNote"></p>
      <a id="cardPhoto" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" hidden>
        <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m3 16 5-5 6 6 3-3 4 4"/><circle cx="15" cy="9" r="1.5"/></svg>
        <span>\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0444\u043E\u0442\u043E<small id="photoHost" dir="ltr"></small></span>
        <svg viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10"/></svg>
      </a>
      <button id="cardEdit" hidden><svg viewBox="0 0 24 24"><path d="m4 16-1 5 5-1L21 7l-4-4Zm10-10 4 4"/></svg>\u0420\u0435\u0434\u0430\u0433\u0443\u0432\u0430\u0442\u0438 \u0443 2D</button>
    </section>
    <section id="status" role="status">
      <h1>\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u043C\u0430\u043A\u0435\u0442\u0430\u2026</h1>
      <p></p><button hidden>\u0421\u043F\u0440\u043E\u0431\u0443\u0432\u0430\u0442\u0438 \u0449\u0435 \u0440\u0430\u0437</button>
      <noscript>\u0414\u043B\u044F \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u0434\u0443 \u0443\u0432\u0456\u043C\u043A\u043D\u0456\u0442\u044C JavaScript.</noscript>
    </section>
  </main><dialog id="report" aria-labelledby="reportTitle">
    <form method="dialog">
      <h2 id="reportTitle">\u041E\u0431\u2019\u0454\u043A\u0442\u0438 \u043D\u0430 \u043F\u043B\u0430\u043D\u0456</h2>
      <p id="reportName"></p>
      <button id="reportClose" aria-label="\u0417\u0430\u043A\u0440\u0438\u0442\u0438 \u0441\u043F\u0438\u0441\u043E\u043A" autofocus><svg viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
    </form>
    <input id="objectQuery" type="search" placeholder="\u0417\u043D\u0430\u0439\u0442\u0438 \u0437\u0430 \u043D\u0430\u0437\u0432\u043E\u044E \u0430\u0431\u043E \u0442\u0438\u043F\u043E\u043C" aria-label="\u041F\u043E\u0448\u0443\u043A \u043E\u0431\u2019\u0454\u043A\u0442\u0430" autocomplete="off">
    <div id="objectList"></div>
    <details id="summary">
      <summary>\u0417\u0432\u0435\u0434\u0435\u043D\u043D\u044F \u043F\u043E \u0434\u0456\u043B\u044F\u043D\u0446\u0456</summary>
      <dl id="counts"></dl>
      <p id="omissions"></p>
      <p>\u042F\u043A\u0449\u043E \u0432\u0438\u0441\u043E\u0442\u0443 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u043E, \u043C\u043E\u0434\u0435\u043B\u044C \u043C\u0430\u0454 \u0443\u043C\u043E\u0432\u043D\u0443 \u0432\u0438\u0441\u043E\u0442\u0443. \u041F\u0440\u0438\u0445\u043E\u0432\u0430\u043D\u0456 \u043E\u0431\u2019\u0454\u043A\u0442\u0438 \u0434\u043E \u043F\u0456\u0434\u0440\u0430\u0445\u0443\u043D\u043A\u0443 \u043D\u0435 \u0432\u0445\u043E\u0434\u044F\u0442\u044C.</p>
    </details>
  </dialog>`;try{let o={name:e.name,...Ru(e)},a=sg(r,{data:o,records:e.objects},t,n,s);return()=>{let l=a();return r.replaceChildren(),l}}catch(o){throw r.replaceChildren(),o}}var ig=document.getElementById("initialPlan");if(ig)try{sg(document,Cu(ig.textContent),i=>showError("\u041F\u0435\u0440\u0435\u0433\u043B\u044F\u0434 \u043F\u0440\u0438\u0437\u0443\u043F\u0438\u043D\u0435\u043D\u043E",i)),performance.mark("viewer-first-frame"),statusPanel.hidden=!0,document.body.classList.add("ready"),document.getElementById("reset").disabled=!1,document.getElementById("open").disabled=!1}catch(i){i.message.startsWith("WebGL 2")?showError("WebGL 2 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439","\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0430\u043F\u0430\u0440\u0430\u0442\u043D\u0435 \u043F\u0440\u0438\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044F \u0430\u0431\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0439\u0442\u0435 \u043C\u0430\u043A\u0435\u0442 \u0432 \u0456\u043D\u0448\u043E\u043C\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0456."):showError("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 3D","\u041F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0456\u0442\u044C \u043C\u0430\u043A\u0435\u0442 \u0430\u0431\u043E \u0441\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0456\u043D\u0448\u0438\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440.")}else window.LeDacha3D={mount:zS};})();
