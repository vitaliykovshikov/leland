// One catalogue for the classic editor and the bundled viewer. Dimensions are
// planning estimates in metres. Herbaceous clumps reuse the v1 shrub footprint.
const plantSpecies={
  currant:{section:'Кущі та горіхи',name:'Смородина',kind:'shrub',diameter:1.4,color:'#508337'},
  lavender:{section:'Багаторічники',name:'Лаванда',kind:'shrub',diameter:.8,color:'#8059ba'},

  juniper:{name:'Ялівець горизонтальний',latin:'Juniperus horizontalis',kind:'shrub',diameter:2,height:.3,color:'#518986',
    light:'Сонце',soil:'Сухий ґрунт',tip:'Сланка хвойна рослина для схилів і піщаних місць. Потрібен добрий дренаж.'},
  lilac:{name:'Бузок звичайний',latin:'Syringa vulgaris',kind:'shrub',diameter:3,height:4,color:'#ac78cc',
    light:'Сонце',soil:'Дренований ґрунт',tip:'Найрясніше цвіте на сонці. На кислому ґрунті перевірте pH перед посадкою.'},
  hydrangea:{name:'Гортензія волотиста «Лаймлайт»',latin:'Hydrangea paniculata ‘Limelight’',kind:'shrub',diameter:2.2,height:2.2,color:'#dce99d',
    light:'Сонце або півтінь',soil:'Вологий ґрунт',tip:'На піщаних місцях замульчуйте ґрунт і регулярно поливайте. Суцвіття з часом рожевіють.'},
  cinquefoil:{name:'Перстач кущовий',latin:'Dasiphora fruticosa',alias:'Potentilla fruticosa',kind:'shrub',diameter:1.2,height:.9,color:'#ffc334',
    light:'Сонце або півтінь',soil:'Дренований ґрунт',tip:'На сонці утворює більше жовтих квіток. Підходить для невисокого бордюру.'},
  ninebark:{name:'Пухироплідник калинолистий',latin:'Physocarpus opulifolius',kind:'shrub',diameter:1.8,height:2.1,color:'#89435c',
    light:'Сонце або півтінь',soil:'Свіжий ґрунт',tip:'Для живоплоту або кольорового акценту. У моделі показано форму з бордовим листям, що краще зберігає колір на сонці.'},
  dogwood:{name:'Дерен білий',latin:'Cornus alba',alias:'Свидина біла',kind:'shrub',diameter:2.5,height:2.6,color:'#88ad58',
    light:'Сонце або півтінь',soil:'Вологий ґрунт',tip:'Підходить для вологішої частини саду. Молоді пагони взимку вирізняються червоною корою.'},

  hosta:{name:'Хоста',latin:'Hosta',kind:'shrub',perennial:true,diameter:1,height:.5,color:'#568f79',
    light:'Півтінь або тінь',soil:'Вологий ґрунт',tip:'Для місця під кроною з гумусним ґрунтом. Вибирайте зимостійкий сорт і не допускайте пересихання.'},
  peony:{name:'Півонія молочноквіткова',latin:'Paeonia lactiflora',kind:'shrub',perennial:true,diameter:1,height:.9,color:'#e77698',
    light:'Сонце',soil:'Свіжий ґрунт',tip:'Потребує родючого ґрунту без застою води. Залиште місце для розростання куртини.'},
  iris:{name:'Півники сибірські',latin:'Iris sibirica',alias:'Ірис сибірський',kind:'shrub',perennial:true,diameter:.8,height:.9,color:'#7354c4',
    light:'Сонце або півтінь',soil:'Вологий ґрунт',tip:'Підходять для вологого краю копанки. Висаджуйте на березі вище рівня води.'},
  echinacea:{name:'Ехінацея пурпурова',latin:'Echinacea purpurea',kind:'shrub',perennial:true,diameter:.6,height:1,color:'#d35b97',
    light:'Сонце або півтінь',soil:'Дренований ґрунт',tip:'Краще цвіте на відкритому місці. Після вкорінення переносить посуху, приваблює запилювачів.'}
};

// Stable adult keys keep old projects readable. The other sizes have their own
// species IDs, so copy, undo and JSON need no additional per-object properties.
(()=>{
  const sun='Сонце',partial='Сонце або півтінь',drained='Дренований ґрунт',moist='Вологий ґрунт';
  const fruit='Плодові дерева',leaf='Листяні дерева',needle='Хвойні дерева';
  function tree(key,name,latin,section,color,adult,small,tip,options={}){
    const {old,alias,light=sun,soil=drained}=options;
    const base={kind:'tree',base:key,section,name,latin,alias,color,light,soil,tip};
    for(const [suffix,stage,size] of [['Young','Мала',small],['','Доросла',adult],['Old','Стара',old]]){
      if(!size)continue;
      const [diameter,height]=size;
      const label=key==='peach'?(suffix?'Малий':'Дорослий'):stage;
      plantSpecies[key+suffix]={...base,diameter,height,stage:label,baseName:name,
        name:suffix?name+' ('+label.toLowerCase()+')':name};
    }
  }
  tree('apple','Яблуня','Malus domestica',fruit,'#609333',[4,4.22],[1.4,2.1],
    'Для старої яблуні передбачено широку розлогу крону.',{old:[6,5.2],alias:'Яблоня'});
  tree('cherry','Вишня','Prunus cerasus',fruit,'#9eaf53',[3,3.76],[1.2,1.8],
    'Вишню на плані позначено світло-рожевим цвітом.');
  tree('sweetCherry','Черешня','Prunus avium',fruit,'#649646',[5,6],[1.5,2.4],
    'На плані позначена парами темно-червоних плодів.');
  tree('plum','Слива','Prunus domestica',fruit,'#578442',[3.6,4.4],[1.3,2],
    'Для старої сливи передбачено широку нерівну крону.',{old:[5,4.8]});
  tree('peach','Персик','Prunus persica',fruit,'#8ca854',[3.4,3.2],[1.4,1.7],
    'Персик позначений помаранчевими плодами на невисокій кроні.');
  tree('pear','Груша','Pyrus communis',fruit,'#528047',[4,5.5],[1.2,2.2],
    'У моделі груша має видовжену крону та жовто-зелені плоди.');
  tree('birch','Береза','Betula pendula',leaf,'#82a846',[5,10.4],[1.5,3],
    'Для берези характерні світлий стовбур і звислі гілки.',{light:partial,soil:moist});
  tree('rowan','Горобина звичайна','Sorbus aucuparia',leaf,'#689343',[5,8],[1.4,2.3],
    'Залиште місце для широкої крони з помаранчевими гронами.',{soil:'Свіжий ґрунт'});
  tree('magnolia','Магнолія','Magnolia',leaf,'#83a254',[3.6,3.8],[1.2,1.5],
    'Орієнтир для моделі — магнолія зірчаста. Уточніть розміри свого сорту.',{light:partial,soil:moist});
  tree('spruce','Ялина','Picea abies',needle,'#33725a',[3.6,7.69],[1,1.6],
    'У моделі показано ярусну крону зі звислими краями гілок.',{soil:moist});
  tree('conica','Ялина канадська «Коніка»','Picea glauca ‘Conica’',needle,'#589e61',[1.6,3],[.6,.9],
    'Компактна ялина зі щільною конічною кроною.',{alias:'Канадська сосна Сосна канадська Коніка'});
  tree('thuja','Туя західна «Смарагд»','Thuja occidentalis ‘Smaragd’',needle,'#22724b',[1.2,4],[.5,1.2],
    'Вузька вічнозелена крона підходить для живоплоту. Під час посухи потрібен полив.',{light:partial,soil:moist});
  tree('larch','Модрина','Larix decidua',needle,'#8ab64e',[5.6,12],[1.6,2.8],
    'На плані показана в літньому забарвленні.',{alias:'Мудрина',soil:moist});

  function plant(key,name,latin,section,diameter,height,color,tip,options={}){
    plantSpecies[key]={kind:'shrub',section,name,latin,diameter,height,color,tip,light:partial,soil:drained,...options};
  }
  const berry='Кущі та горіхи',bush='Кущі',climber='Ліани',grass='Злаки';
  plant('elder','Бузина (мала)','Sambucus nigra',berry,1.2,1.3,'#658943','Невеликий кущ із темними гронами.',{soil:moist});
  plant('viburnum','Калина (середня)','Viburnum opulus',berry,2,2.2,'#548344','Залиште місце для розлогих гілок із червоними гронами.',{soil:moist});
  plant('hazel','Ліщина','Corylus avellana',berry,3.6,4,'#749444','Багатостовбурний кущ із широкою кроною.',{alias:'Фундук'});
  plant('cotoneaster','Кизильник','Cotoneaster',bush,1.6,.6,'#346a46','Модель низького кизильника з горизонтальними гілками.',{alias:'Кізильник'});
  plant('pyracantha','Піраканта','Pyracantha',bush,2,2.4,'#366846','У моделі показано кущ з яскравими помаранчевими ягодами.',{alias:'Піроканта'});
  plant('grape','Виноград','Vitis vinifera',climber,1.6,2,'#789739','Одна лоза. Для цілого ряду виберіть «Сад і город» → «Шпалера».',{light:sun});
  plant('wisteriaSmall','Гліцинія (мала)','Wisteria',climber,1,1.4,'#aa7bd4','Молода ліана зі звислими китицями.',{alias:'Вістерія'});
  plant('wisteria','Гліцинія (середня)','Wisteria',climber,2.4,2.8,'#9463c9','Розлога ліана для перголи або іншої опори.',{alias:'Вістерія'});
  plant('veitchii','Дівочий виноград «Вічі» (малий)','Parthenocissus tricuspidata ‘Veitchii’',climber,.8,1.2,'#b74637','Дівочий виноград тризагострений в осінньому забарвленні.',{alias:'Вічі малий'});
  plant('actinidia','Актинідія','Actinidia',climber,1.8,2.6,'#6c9d44','Діаметр позначає ширину ліани на опорі.',{soil:moist});
  plant('miscanthus','Міскантус','Miscanthus',grass,1.3,1.9,'#97a449','Одна куртина з високими світлими волотями.',{alias:'Міскантуси',light:sun});
  plant('pennisetum','Пенісетум','Pennisetum',grass,.9,.8,'#a1a444','Одна куртина з пухнастими колосками.',{alias:'Пенісетуми Пеннісетум Пеннісетуми Перистощетинник Cenchrus',light:sun});
  plant('periwinkle','Барвінок','Vinca minor','Багаторічники',1,.15,'#397756','Низький покрив із синіми квітами. Діаметр задає розмір однієї плями.',{perennial:true,light:'Півтінь або тінь'});
})();
if(typeof module!=='undefined')module.exports=plantSpecies;
