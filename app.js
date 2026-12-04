'use strict';

const $ = (id) => document.getElementById(id);
const escapeHTML = (text = '') => String(text).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CITY_NAMES = { wuhan:'武汉', jingzhou:'荆州', yichang:'宜昌' };
const CITY_POINTS = { wuhan:[30.575,114.315], jingzhou:[30.352,112.190], yichang:[30.697,111.286] };
const CITY_NIGHTS = { wuhan:'2 晚 + 1 晚', jingzhou:'1 晚', yichang:'3 晚' };
const LUNAR = ['除夕','初一','初二','初三','初四','初五','初六','初七'];
const OPEN_NOTE = '2027 年春节开放、预约及演出安排尚待官方公布，出发前请再确认。';
const spot = (id,num,name,city,point,days,duration,summary,intro,address,why,tip,source,label,role='main') => ({id,num,name,city,point,days,duration,summary,intro,address,why,tip,source,label,role});
const SPOTS = [
  spot('station',1,'武汉站','wuhan',[30.6097,114.4241],[1,8],'交通参考','高铁进出武汉的方位参考。','武汉站是武汉的主要高铁车站之一，可以换乘地铁进城。本页用它表示北京往返武汉的交通方位；具体到站、返程车站与车次仍待购票确认，地图标记不代表已确定从这座车站出发。','武汉市洪山区 · 武汉站参考区域','先了解车站与市区的关系，安排进出城的时间。','带孩子和行李时，为出站、换乘和用餐留出余量。','https://www.12306.cn/','铁路 12306','reference'),
  spot('museum',2,'湖北省博物馆','wuhan',[30.5640058,114.3599758],[2],'2–3 小时','从编钟与越王勾践剑认识荆楚。','湖北省博物馆位于东湖之畔，曾侯乙编钟、越王勾践剑等馆藏让楚地历史变得具体。可以先挑重点展厅，带孩子边看边讲，不必一次走完所有展览。编钟演奏是否开放及具体场次，请以当时的官方公告为准。','武汉市武昌区东湖路 160 号','国宝与楚文化集中在一处，是这趟湖北旅行的好起点。','先选孩子感兴趣的两三件文物，参观中间留时间坐下休息。','http://www.hbww.org/','湖北省博物馆官网','alternate'),
  spot('donghu',3,'东湖听涛','wuhan',[30.5651328,114.3689100],[2],'1–1.5 小时','看完省博，沿湖走一段。','听涛是东湖的滨湖游览区域，湖岸步道、亭阁与开阔水面很适合慢慢散步。看完省博后可以根据天气接一段短步行，把行程留得松一些。地图标的是听涛区域参考位置，入园和停车仍需按现场指引选择。','武汉东湖生态旅游风景区 · 听涛区域','比继续赶景点轻松，给大人和孩子都留一点户外时间。','冬天湖边有风，选一段平缓步道即可，不必绕湖走很久。','https://www.wuhan.gov.cn/','武汉市人民政府','alternate'),
  spot('tower',4,'黄鹤楼 · 远观（不入园）','wuhan',[30.5470810,114.2970471],[1],'30–45 分钟（远观）','远观黄鹤楼，不入园、不登楼。','黄鹤楼位于武昌蛇山，是江南三大名楼之一，现有楼体于 1985 年重建。这趟行程安排在 2 月 5 日远观，不入园、不登楼。地图标注的是楼的位置参考，具体远观地点与时间按高铁抵达情况再选择。','武汉市武昌区蛇山 · 地标位置参考，远观地点待选','从远处看江城地标，安排一段短散步即可。','不进入景区，不安排登楼；抵达后按实际时间留一段短散步。','http://www.cnhhl.com/','黄鹤楼公园官网'),
  spot('bridge',5,'武汉长江大桥','wuhan',[30.5517920,114.2834570],[2],'30–40 分钟','在江边看新中国第一座长江大桥。','武汉长江大桥于 1957 年通车，是长江上第一座公路铁路两用桥。它把龟山与蛇山连接起来，桥头和江边都有观看桥梁的角度。可以在黄鹤楼之后顺路看一眼，是否上桥步行，按天气、现场通行情况和体力决定。','武汉长江两岸之间 · 桥梁参考位置','桥梁、江水与两岸山势，组成武汉最有辨识度的景观。','桥上风通常更明显，带低龄孩子也可以选择江边远观。','https://www.hubei.gov.cn/','湖北省人民政府','alternate'),
  spot('oldtown',6,'荆州古城墙 · 东门宾阳楼','jingzhou',[30.3502871,112.2104491],[4],'1.5–2 小时','登城、看护城河，慢慢进入楚地。','荆州古城墙、城门与护城河保留了古城的格局，东门宾阳楼是其中有代表性的地点。荆州段的主安排是古城墙，暂放在 2 月 8 日上午，适配前一晚抵达的节奏。登城开放范围以现场公告为准，不必走完整圈。','荆州市荆州区 · 古城东门宾阳楼','沿城墙与护城河走一段，感受荆州的历史轮廓。','城墙台阶不一定平整，想轻松一些就以城门和护城河周边为主。','https://www.hubei.gov.cn/jmct/hbgk/202604/t20260412_5912206_5.shtml','湖北省人民政府 · 荆州'),
  spot('jzmuseum',7,'荆州博物馆','jingzhou',[30.3556235,112.1745154],[4],'1.5–2 小时','漆器、简牍与楚秦汉的生活。','荆州博物馆的楚秦汉漆木器、简牍和丝织品，是理解当地历史的重要线索。这里保留景点介绍，作为未确认备选。它没有被安排进默认行程，也不会代替古城墙；是否参观，需要你决定后再加入。','荆州市荆州区荆中路 166 号','荆州出土文物让楚文化从概念变成具体的生活用品。','参观前可以先讲一点楚国故事，把注意力放在几件好理解的文物上。','http://www.jzmsm.org/','荆州博物馆官网','alternate'),
  spot('riverpark',8,'宜昌江滨公园','yichang',[30.6935,111.2915],[4,6],'40–60 分钟','到达之后，不赶路的江边散步。','宜昌沿江有连续的公共休闲空间，江滨公园是市区散步的一个选择。到达当天如果还早，可以沿江走一小段；如果三峡人家当天遇到天气或体力问题，也可以把江边散步与酒店休息作为替代。这里标注的是公园参考区域。','宜昌市西陵区沿江大道 · 江滨公园区域','让山水行程之间有一段不需要买票和赶时间的休息。','选有照明、平缓的步道，遇到湿滑台阶就绕开。','https://www.yichang.gov.cn/','宜昌市人民政府','alternate'),
  spot('lock',9,'葛洲坝船闸','yichang',[30.7379884,111.2750341],[5],'随游船安排','看船如何随水位升降。','葛洲坝水利枢纽的船闸帮助船舶跨越水位差。乘坐两坝一峡游船时，可以按航线安排观察过闸过程，把抽象的水利工程变成直观体验。地图用水利枢纽作为参考点；船闸是运行区域，游览方式及是否经过以船票产品为准。','宜昌市西陵区 · 葛洲坝枢纽参考位置','船随水位变化，是孩子很容易理解的工程体验。','在船舱内也可以观察；甲板有风时不必一直站在外面。','https://www.ctg.com.cn/','中国长江三峡集团'),
  spot('gorge',10,'西陵峡','yichang',[30.7768,111.1332],[5],'随游船安排','在船上进入峡江山水。','西陵峡是长江三峡的一部分，沿江山势、支流和村落构成了层次丰富的峡谷景观。两坝一峡航线可从水面观看其中的江段，具体经过范围以购买的产品为准。它在本页代表沿江景观，不是一处可以按这个点位直接进入的独立景区入口。','宜昌西陵峡江段 · 地图参考位置','这趟旅行中，从城市走入峡江的主要风景段。','冬天江上有风，船舱与甲板交替观看，安排好孩子的休息。','https://www.hubei.gov.cn/hbfb/szsm/202603/t20260306_5886290.shtml','湖北省人民政府 · 两坝一峡'),
  spot('dam',11,'三峡大坝 · 坛子岭','yichang',[30.8346135,111.0192825],[5],'坝区约 2–3 小时','从观景平台理解工程的尺度。','三峡大坝旅游区设有坛子岭、185 平台等观景区域，可以从不同角度观看坝体与船闸。选择大坝方案时，自驾前往游客接待区域，再按景区安排换乘游览。地图标注坛子岭参考位置，实际停车、换乘和开放路线应以当日公告为准。','宜昌市夷陵区三斗坪镇 · 三峡大坝旅游区','大尺度的水利工程，适合把地理与工程知识放在一起看。','观景平台可能有风，景区换乘和排队也要计算在总时间里。','https://www.ctg.com.cn/','中国长江三峡集团'),
  spot('renjia',12,'三峡人家','yichang',[30.7867376,111.1484975],[6],'3–4 小时','龙津溪、吊脚楼与土家风情。','三峡人家将峡江风光、溪谷与土家文化场景结合起来，龙津溪和沿溪吊脚楼是其中有代表性的游览内容。可以按体力选择水边与溪谷区域，交通、索道和演出场次以景区安排为准。冬天如果天气不理想，保留酒店休息的替代方案。','宜昌市夷陵区三斗坪镇 · 三峡人家景区参考位置','在看过大坝或峡江之后，换一个更接近当地生活的角度。','步行和台阶较多，别把所有区域都设为必去，中途留出休息。','http://www.sanxiarenjia.com/','三峡人家官网'),
  spot('hankou',13,'汉口江滩','wuhan',[30.5932,114.3010],[7],'约 1 小时','回到武汉，给傍晚留一段江风。','汉口江滩是武汉沿江的公共休闲区域，江面与对岸城市景观适合边走边看。2 月 11 日回武汉后的主安排是逛汉口，江滩是这个区域的参考地点之一。具体走哪一段可以现场选择，不需要把每个参考点都当成必须打卡。','武汉市江岸区沿江大道 · 汉口江滩参考区域','从峡江回到江城，给旅行留一个轻松的尾声。','冬天不必长时间站在江边，选一段平缓、有照明的步道即可。','https://www.wuhan.gov.cn/','武汉市人民政府'),
  spot('lihuangpi',14,'黎黄陂路','wuhan',[30.5893019,114.2952376],[7],'40–60 分钟','老建筑与街角，慢慢逛汉口。','黎黄陂路及周边街区保留着一批近代历史建筑，红砖、拱窗与街巷尺度带来不同于武昌的城市体验。可以与汉口江滩搭配短途步行，看看建筑、找个地方吃饭。春节店铺是否营业各不相同，不把某一家餐厅当作行程的唯一选择。','武汉市江岸区黎黄陂路','最后一晚换个街区，补一点汉口的城市气质。','有些路段仍有车辆，慢走即可；老建筑的内部开放情况各不相同。','https://www.wuhan.gov.cn/','武汉市人民政府'),
];
SPOTS.find(s=>s.id==='tower').required=true;
SPOTS.filter(s=>['hankou','lihuangpi'].includes(s.id)).forEach(s=>{s.role='main';s.areaReference=true;});
const spotRoleLabel=(s)=>s.required?'必去 · 远观':s.id==='oldtown'?'荆州主安排':s.areaReference?'汉口参考点':s.role==='alternate'?'未确认备选':s.role==='reference'?'交通参考':'行程地点';
const SPOT_BY_ID = Object.fromEntries(SPOTS.map(s=>[s.id,s]));
const HOTELS = {
  wuhan:{name:'武汉万达瑞华',point:[30.5548458,114.3420450],address:'武汉市武昌区东湖路 138 号',status:'已订',note:'2 月 5—7 日 · 2 晚 · 行政房 2 间，含双早与行政酒廊权益'},
  jingzhou:{name:'荆州万枫酒店（古城万达店）',point:[30.345071583760376,112.2145475254351],address:'荆州市荆州区北京西路 638 号',status:'已订',note:'2 月 7—8 日 · 1 晚 · 2 间房，每间含双早',source:'https://hk.trip.com/hotels/jingzhou-hotel-detail-39286556/fairfield-by-marriott-jingzhou/'},
  yichang:{name:'宜昌外滩雅高美爵',point:[30.661835,111.330423],address:'宜昌市沿江大道 188-9 号',status:'已订',note:'2 月 8—11 日 · 3 晚 · 高级大床房含双早；豪华大床房不含早餐'},
  last:{name:'武汉站杨春湖亚朵酒店',point:[30.621081595865174,114.40900840607951],address:'武汉市洪山区友谊大道 1388 号 5 号楼',status:'已订',note:'2 月 11—12 日 · 1 晚 · 高级城景大床房 2 间，含早餐与免费送站'},
};
const DAYS = [
  {id:1,title:'抵达武汉，远观黄鹤楼',city:'北京 → 武汉',short:'黄鹤楼远观',summary:'高铁抵达武汉后安排远观黄鹤楼，不进入景区、不登楼。具体时段按到达时间安排，再入住休息与用餐。',transport:'北京 → 武汉 · 高铁约 4–6 小时；市内用地铁或打车。',main:['station','tower'],alt:[],hotel:'wuhan',note:'黄鹤楼按远观安排，具体观察点与时段待高铁车次确定，不预排入园。'},
  {id:2,title:'武汉市内活动',city:'武汉',short:'武汉市内',summary:'武汉市内活动，具体景点尚未确认，当天安排留待你决定。',transport:'武汉市内 · 地铁或打车。',main:[],alt:['museum','donghu','bridge'],hotel:'wuhan',note:'未确认备选不计入默认路线；黄鹤楼远观已安排在 5 号。'},
  {id:3,title:'武汉停留，荆州暂按晚到',city:'武汉 → 荆州',short:'荆州暂按晚到',summary:'白天留在武汉，暂按傍晚出发、晚上抵达荆州规划，到后入住万枫酒店休息。',transport:'武汉 → 荆州 · 自驾约 3–3.5 小时，出发时段待定。',main:[],alt:[],hotel:'jingzhou',note:'按晚到的节奏留时间，古城墙放在 8 号上午。'},
  {id:4,title:'荆州古城墙，随后前往宜昌',city:'荆州 → 宜昌',short:'荆州古城墙',summary:'在万枫酒店吃早餐后，上午逛荆州古城墙，之后自驾前往宜昌，入住休息。',transport:'荆州 → 宜昌 · 自驾约 1.5–2 小时。',main:['oldtown'],alt:['jzmuseum','riverpark'],hotel:'yichang',note:'古城墙是荆州主安排；博物馆仅作未确认备选，不计入默认行程。'},
  {id:5,title:'两坝一峡 / 三峡大坝',city:'宜昌',short:'游船 / 大坝',summary:'这一天二选一：坐游船看峡江，或自驾去大坝。选择后，地图和当天安排一起更新。',transport:'',main:[],alt:[],hotel:'yichang',note:'两坝一峡部分套餐可能包含大坝，以所购产品为准；这里按两种出游方案二选一。'},
  {id:6,title:'溪谷与三峡人家',city:'宜昌',short:'三峡人家',summary:'在龙津溪与吊脚楼之间慢慢走，按天气和体力决定游览范围。',transport:'宜昌市区往返三峡人家 · 自驾，单程约 1–1.5 小时；景区交通另按当日安排。',main:['renjia'],alt:['riverpark'],hotel:'yichang',note:'不适合户外时，改成江边短散步与酒店休息。'},
  {id:7,title:'回武汉，逛汉口一带',city:'宜昌 → 武汉 · 汉口',short:'回武汉逛汉口',summary:'上午从宜昌回武汉，抵达后安排逛汉口一带，晚上在武汉住一晚。江滩与黎黄陂路作为区域参考点。',transport:'宜昌 → 武汉 · 自驾约 4–5 小时；抵达后在汉口步行、地铁或打车。',main:['hankou','lihuangpi'],alt:[],hotel:'last',note:'汉口是当天主安排，参考点不要求全部打卡；晚上入住武汉站杨春湖亚朵酒店，为次日返程留出余量。'},
  {id:8,title:'回北京，留一点余味',city:'武汉 → 北京',short:'高铁返京',summary:'高铁回北京，八天七晚到这里结束。',transport:'武汉 → 北京 · 高铁约 4–6 小时，车站与车次待购票确认。',main:['station'],alt:[],hotel:null,note:'前一天已经回到武汉，返程当天按车次从容出发。'},
];
const PLANS = {
  cruise:{label:'游船方案',title:'两坝一峡',duration:'约 1 天',main:['lock','gorge'],summary:'把一天交给游船，从水面观看葛洲坝过闸与西陵峡风光。具体航线、集合点与是否包含大坝，按所购产品确认。',transport:'游船 + 产品内接驳；按船票要求抵达集合点。'},
  dam:{label:'大坝方案',title:'三峡大坝',duration:'自驾往返约半天',main:['dam'],summary:'自驾前往三峡大坝旅游区，按景区安排换乘游览观景平台。剩下半天留给市区或酒店休息。',transport:'自驾 + 景区接驳；坝区参观约 2–3 小时，往返预留半天。'},
};
let rememberedPlan='cruise',planConfirmed=false;
try{const stored=localStorage.getItem('hubei-trip-plan');if(stored==='dam'||stored==='cruise'){rememberedPlan=stored;planConfirmed=true;}}catch{}
const state = {view:'all',plan:rememberedPlan,planConfirmed,hotels:true,city:'all',keyword:'',selected:null,selectedHotel:null};
const dateLabel = (id) => `2月${id+4}日`;
const getDay = () => typeof state.view==='number' ? DAYS[state.view-1] : null;
const mainIds = (d) => d.id===5 ? PLANS[state.plan].main : d.main;
const visibleSpots = () => {
  const d=getDay(); const ids=d?[...mainIds(d),...d.alt]:SPOTS.map(s=>s.id);
  return SPOTS.filter(s=>ids.includes(s.id)&&(state.city==='all'||s.city===state.city)&&(!state.keyword||`${s.name}${s.summary}${s.intro}`.includes(state.keyword)));
};

const map = L.map('map',{minZoom:1,zoomControl:false,scrollWheelZoom:true,attributionControl:true});
const markers = L.layerGroup().addTo(map);
const routeLayer = L.layerGroup().addTo(map);
const hotelLayer = L.layerGroup().addTo(map);
L.control.zoom({position:'topright'}).addTo(map);
map.attributionControl.setPrefix('<a href="https://leafletjs.com/" target="_blank" rel="noopener">Leaflet</a>');
document.querySelector('.leaflet-control-zoom-in').setAttribute('aria-label','放大地图');
document.querySelector('.leaflet-control-zoom-out').setAttribute('aria-label','缩小地图');
let tileLayer, tileRequest = 0;
let basemapMode = 'loading';
async function addTiles(kind='calm') {
  const request = ++tileRequest;
  if(tileLayer) { map.removeLayer(tileLayer); tileLayer = null; }
  $('tile-error').hidden=true;
  basemapMode = 'loading';
  if(kind==='calm') {
    try {
      const probe=document.createElement('canvas');probe.width=probe.height=1;const context=probe.getContext('webgl2');if(!context)throw new Error('Vector rendering unavailable');context.getExtension('WEBGL_lose_context')?.loseContext();
      const maplibre = await import('./map-preview/maplibre-gl.js');
      maplibre.setWorkerUrl(new URL('./map-preview/maplibre-gl-worker.js',location.href).href);
      window.maplibregl=maplibre;
      await import('./vendor/leaflet-maplibre-gl.js');
      const {loadCalmStyle} = await import('./map-style.js');
      const style = await loadCalmStyle();
      if(request!==tileRequest)return;
      const layer=L.maplibreGL({style,localIdeographFontFamily:'sans-serif',fadeDuration:0,canvasContextAttributes:{preserveDrawingBuffer:true},attributionControl:{customAttribution:'<a href="https://openfreemap.org/" target="_blank" rel="noopener">OpenFreeMap</a> © OpenMapTiles · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}});
      tileLayer=layer;layer.addTo(map);
      const gl=layer.getMaplibreMap();
      gl.on('load',()=>{if(request===tileRequest){basemapMode='calm';$('tile-error').hidden=true;}});
      gl.on('error',()=>{if(request===tileRequest)$('tile-error').hidden=false;});
      return;
    } catch { if(request!==tileRequest)return; return addTiles('topo'); }
  }
  const topo=kind==='topo';
  const url=topo?'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}':'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
  const layer=L.tileLayer(url,{maxZoom:18,attribution:topo?'Tiles © Esri — Esri, HERE, Garmin, USGS, NOAA':'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'});
  let failed=0;layer.on('tileerror',()=>{if(++failed===3){if(topo)addTiles('osm');else $('tile-error').hidden=false;}});
  layer.on('load',()=>{basemapMode=kind;const el=layer.getContainer();if(el)el.classList.add('map-tiles');});
  tileLayer=layer;layer.addTo(map);
}
addTiles();

function createIcon(html,className,size,anchor){return L.divIcon({html,className,iconSize:size,iconAnchor:anchor});}
function updateMarkers(){
  markers.clearLayers(); hotelLayer.clearLayers();
  const list=visibleSpots(); const zoom=map.getZoom();
  const day=getDay(); const dayCities={1:['wuhan'],2:['wuhan'],3:['wuhan','jingzhou'],4:['jingzhou','yichang'],5:['yichang'],6:['yichang'],7:['yichang','wuhan'],8:['wuhan']};
  if(zoom<10){
    for(const city of Object.keys(CITY_NAMES)){
      const items=list.filter(s=>s.city===city);if(!items.length&&(!day||!dayCities[day.id].includes(city)||state.keyword||(state.city!=='all'&&state.city!==city)))continue;
      const point=items.length===1?items[0].point:(day?.id===7&&city==='wuhan'?SPOT_BY_ID.hankou.point:CITY_POINTS[city]);
      const cityName=day?.id===7&&city==='wuhan'?'汉口':CITY_NAMES[city];
      const html=`<div class="city-label city-${city}"><span class="city-dot"></span><div><b>${cityName}</b><small>${items.length?items.length+' 处地点参考':'行程交通'}</small></div><span class="city-arrow">↗</span></div>`;
      const marker=L.marker(point,{icon:createIcon(html,'city-marker',[1,1],[0,0]),title:`${cityName}，点击查看地点`,keyboard:true}).addTo(markers);
      marker.on('click',()=>{if(!items.length){map.flyTo(point,11,{duration:.7});}else if(items.length===1){map.flyTo(items[0].point,12,{duration:.7});}else{map.flyToBounds(items.map(s=>s.point),{padding:[40,40],maxZoom:12,duration:.7});if(map.getBoundsZoom(L.latLngBounds(items.map(s=>s.point)))<10)map.flyTo(CITY_POINTS[city],10,{duration:.7});}});
    }
    if(state.view==='nation'){
      const html='<div class="city-label"><span class="city-dot"></span><div><b>北京</b><small>高铁往返</small></div></div>';
      L.marker([39.8949,116.315],{icon:createIcon(html,'city-marker',[1,1],[0,0]),interactive:false}).addTo(markers);
    }
  }else{
    for(const s of list){
      const alt=s.role==='alternate';
      const html=`<span class="spot-pin ${alt?'alt':''} ${s.required?'must':''} ${state.selected===s.id?'selected':''}">${s.num}</span>`;
      const marker=L.marker(s.point,{icon:createIcon(html,'spot-marker',[44,44],[22,22]),title:s.name,keyboard:true,riseOnHover:true}).addTo(markers);
      marker.bindTooltip(s.name,{direction:'top',offset:[0,-16]});marker.on('click',()=>showSpot(s.id));
    }
  }
  if(state.hotels&&zoom>=10){
    const d=getDay();const ids=[...new Set([...(d?(d.hotel?[d.hotel]:[]):Object.keys(HOTELS)),...(state.selectedHotel?[state.selectedHotel]:[])])];
    for(const id of ids){const h=HOTELS[id];if(!h?.point)continue;
      const marker=L.marker(h.point,{icon:createIcon('<span class="hotel-pin">▥</span>','hotel-marker',[44,44],[22,22]),title:h.name,keyboard:true,zIndexOffset:300}).bindTooltip(h.name,{permanent:zoom>=12,direction:'auto',offset:[16,0],className:'hotel-label'}).addTo(hotelLayer);marker.on('click',()=>showHotel(id));
    }
  }
}
map.on('zoomend',updateMarkers);
function drawLine(points,tone='main',dashed=false,weight=3){L.polyline(points,{color:tone==='main'?'#2b6651':tone==='return'?'#bf7146':'#9e8765',weight,opacity:.9,dashArray:dashed?'7 8':null,interactive:false,lineCap:'round'}).addTo(routeLayer);}
function bowed(a,b,amount){return Array.from({length:33},(_,i)=>{const t=i/32;return[a[0]*(1-t)+b[0]*t+Math.sin(Math.PI*t)*amount,a[1]*(1-t)+b[1]*t];});}
function routePoints(){
  const d=getDay();if(!d)return [];
  const spots=mainIds(d).map(id=>SPOT_BY_ID[id].point);
  if(d.id===1)return[SPOT_BY_ID.station.point,HOTELS.wuhan.point,SPOT_BY_ID.tower.point];
  if(d.id===3)return[HOTELS.wuhan.point,HOTELS.jingzhou.point||CITY_POINTS.jingzhou];
  if(d.id===4)return[HOTELS.jingzhou.point||CITY_POINTS.jingzhou,SPOT_BY_ID.oldtown.point,HOTELS.yichang.point];
  if(d.id===7)return[HOTELS.yichang.point,SPOT_BY_ID.hankou.point,SPOT_BY_ID.lihuangpi.point,HOTELS.last.point];
  if(d.id===5&&state.plan==='cruise')return spots;
  if(d.id===5||d.id===6)return[HOTELS.yichang.point,...spots];
  return spots;
}
function updateRoutes(){
  routeLayer.clearLayers();let legend='';
  if(state.view==='all'){
    drawLine([...bowed(CITY_POINTS.wuhan,CITY_POINTS.jingzhou,-.075),...bowed(CITY_POINTS.jingzhou,CITY_POINTS.yichang,-.065).slice(1)]);
    drawLine(bowed(CITY_POINTS.yichang,CITY_POINTS.wuhan,.17),'return',true,2.5);
    legend='<div class="legend-row"><span class="legend-line"></span>去程 · 武汉 → 荆州 → 宜昌</div><div class="legend-row"><span class="legend-line return"></span>返程 · 宜昌 → 武汉</div>';
  }else if(state.view==='nation'){
    drawLine(bowed([39.8949,116.315],SPOT_BY_ID.station.point,-.15),'main',true,2.5);
    drawLine(bowed(SPOT_BY_ID.station.point,[39.8949,116.315],.14),'return',true,2);
    drawLine([CITY_POINTS.wuhan,CITY_POINTS.jingzhou,CITY_POINTS.yichang],'main',false,2);
    legend='<div class="legend-row"><span class="legend-line"></span>北京 ⇄ 武汉 · 高铁</div><div class="legend-row"><span class="legend-line return"></span>湖北段 · 自驾</div>';
  }else{
    const d=getDay(),points=routePoints();if(points.length>1)drawLine(points,d.id===7?'return':'main',d.id===5&&state.plan==='cruise');
    // Unconfirmed alternatives never enter the default route.
    legend=`<div class="legend-row"><span class="legend-line ${d.id===7?'return':''}"></span>${d.id===5?(state.planConfirmed?'':'预览 · ')+escapeHTML(PLANS[state.plan].label):escapeHTML(d.city)} · 当日示意</div>`;
    if(d.id===1)legend+='<div class="legend-row">黄鹤楼 · 远观，不入园</div>';
  }
  $('map-legend').innerHTML=legend+'<p class="legend-caption">路线示意 · 非导航 · 景点编号可点击</p>';
}
function fitView(){
  if(state.view==='all'){map.flyToBounds([[30.29,110.99],[30.90,114.46]],{padding:[12,32],duration:.6});return;}
  if(state.view==='nation'){map.flyToBounds([[30.15,110.65],[40.25,116.9]],{padding:[45,65],duration:.7});return;}
  const d=getDay(),points=[...routePoints()];
  if(d.hotel&&HOTELS[d.hotel]?.point)points.push(HOTELS[d.hotel].point);
  if(!points.length)points.push(CITY_POINTS.wuhan);
  if(points.length===1)map.flyTo(points[0],12,{duration:.6});
  else map.flyToBounds(points,{padding:[50,60],maxZoom:13,duration:.7});
}
function renderNav(){
  $('day-nav').innerHTML=`<button class="day-tab all-tab ${state.view==='all'?'selected':''}" type="button" data-day="all" aria-pressed="${state.view==='all'}"><span class="tab-kicker">THE JOURNEY</span><strong>全程</strong><small>湖北三城</small></button>`+DAYS.map(d=>`<button class="day-tab ${state.view===d.id?'selected':''}" type="button" data-day="${d.id}" aria-pressed="${state.view===d.id}"><span class="tab-kicker">DAY ${String(d.id).padStart(2,'0')}</span><strong>${dateLabel(d.id)}</strong><small>${LUNAR[d.id-1]} · ${d.city.split(' → ').at(-1)}</small></button>`).join('');
}
function spotRow(id,alt=false){const s=SPOT_BY_ID[id];return `<button class="story-spot ${alt?'optional':''}" type="button" data-spot="${id}"><span class="num">${s.num}</span><span class="spot-name">${escapeHTML(s.name)}${s.required?' <em class="required-tag">必去</em>':''}</span><span class="duration">${escapeHTML(s.duration)}</span><span class="arrow">↗</span></button>`;}
function hotelCard(d){
  if(!d.hotel)return '<div class="hotel-card pending"><span class="hotel-symbol">↗</span><div><b>返程 · 无新增住宿</b><p>当天回北京，八天七晚到这里结束。</p></div></div>';
  const h=HOTELS[d.hotel];
  return `<button type="button" class="hotel-card ${h.status==='待定'?'pending':''}" data-hotel="${d.hotel}" aria-label="查看${escapeHTML(h.name)}住宿详情"><span class="hotel-symbol">▥</span><div><b>${escapeHTML(h.name)}</b><span class="hotel-status">${h.status}</span><p>${escapeHTML(h.address)}<br>${escapeHTML(h.note)}</p></div><span class="hotel-card-arrow">↗</span></button>`;
}
function showHotel(id){
  const h=HOTELS[id];if(!h)return;
  state.selected=null;state.selectedHotel=id;state.hotels=true;
  $('hotel-toggle').setAttribute('aria-pressed','true');$('hotel-toggle').textContent='隐藏住宿';
  if(h.point)map.flyTo(h.point,13,{duration:.65});
  updateMarkers();
  const dates=DAYS.filter(d=>d.hotel===id).map(d=>`<button class="dialog-day" type="button" data-dialog-day="${d.id}">D${d.id} · ${dateLabel(d.id)}</button>`).join('');
  $('dialog-content').innerHTML=`<div class="dialog-kicker"><span>住宿</span><span>${escapeHTML(h.status)}</span></div><h2 id="dialog-title">${escapeHTML(h.name)}</h2><p class="dialog-intro">${escapeHTML(h.note)}</p><dl class="dialog-facts"><dt>地址</dt><dd>${escapeHTML(h.address)}</dd><dt>住宿日期</dt><dd>${dates}</dd></dl><p class="opening-note">${h.point?'地图标记为酒店位置参考，具体抵达和停车入口按酒店指引。':'酒店地址和预订已记录，地图点位尚待核实。'}</p>${h.source?`<div class="source-links"><a href="${escapeHTML(h.source)}" target="_blank" rel="noopener noreferrer">酒店公开介绍 ↗</a></div>`:''}`;
  if(!$('spot-dialog').open)$('spot-dialog').showModal();$('dialog-close').focus();
}

function renderPanel(){
  const d=getDay();
  $('panel-title').textContent=d?'这一天，怎么走':'八天，慢慢走';
  $('panel-badge').textContent=d?`${dateLabel(d.id)} · ${LUNAR[d.id-1]}`:'计划行程';
  $('panel-intro').textContent=d?'交通与停留时间均为估计，景区安排待确认。':'武汉 2 晚 → 荆州 1 晚 → 宜昌 3 晚 → 武汉 1 晚。四段住宿均已订；车次与预约尚未确认。';
  if(!d){
    const legs=[['武汉','2 晚','5 号远观黄鹤楼，不入园；其余武汉景点待确认。',2],['荆州','1 晚','7 号暂按晚到、入住万枫，8 号早餐后逛荆州古城墙。',3],['宜昌','3 晚','两天完整游览，大坝或游船二选一，再看三峡人家。',5],['武汉','1 晚','11 号回武汉逛汉口，12 号高铁返京。',7]];
    $('day-detail').innerHTML='<p class="overview-intro">从城市到古城，再进入峡江山水。主线每天留一件值得做的事，其余时间用来休息。</p>'+legs.map((l,i)=>`<div class="overview-leg"><span class="leg-number">${i+1}</span><div><h3>${l[0]}<small>${l[1]}</small></h3><p>${l[2]}</p><button type="button" data-day="${l[3]}">查看这段行程 ↗</button>${hotelCard(DAYS[l[3]-1])}</div></div>`).join('');
  }else{
    const plan=d.id===5?PLANS[state.plan]:null;
    const picker=plan?`<div class="plan-picker" role="group" aria-label="两坝一峡与三峡大坝二选一">${Object.entries(PLANS).map(([id,p])=>`<button type="button" data-plan="${id}" class="plan-button ${id===state.plan&&state.planConfirmed?'selected':''}" aria-pressed="${id===state.plan&&state.planConfirmed}"><span class="plan-check">${id===state.plan&&state.planConfirmed?'✓':''}</span><b>${p.label}</b><small>${p.title} · ${p.duration}</small></button>`).join('')}</div>`:'';
    $('day-detail').innerHTML=`<article class="day-story"><div class="story-meta"><span class="day-id">DAY ${String(d.id).padStart(2,'0')}</span><span>${dateLabel(d.id)}</span><span class="lunar">${LUNAR[d.id-1]}</span></div><h3>${escapeHTML(d.title)}${plan?' <small style="font:10px system-ui;color:var(--orange)">二选一</small>':''}</h3><p class="story-summary">${escapeHTML(d.summary)}</p>${picker}${plan&&!state.planConfirmed?'<p class="candidate-note">两种方案尚未选择，地图先预览游船方案；点击任一方案后再计入复制行程。</p>':''}${plan?`<p class="story-summary">${escapeHTML(plan.summary)}</p>`:''}<div class="transport-note"><span>↗</span>${escapeHTML(plan?plan.transport:d.transport)}</div>${mainIds(d).length?'<p class="section-label">'+(plan?(state.planConfirmed?'本方案地点':'方案预览点位'):d.id===7?'汉口主安排 · 区域参考点':'当天主安排')+'</p>'+mainIds(d).map(id=>spotRow(id)).join(''):''}${d.alt.length?'<details class="candidate-section"><summary>未确认备选 · 不加入默认行程</summary><p class="candidate-note">以下仅保留景点介绍，是否去尚未确认。</p>'+d.alt.map(id=>spotRow(id,true)).join('')+'</details>':''}${hotelCard(d)}<p class="day-note">${escapeHTML(d.note)}</p></article>`;
  }
  $('day-list').innerHTML=DAYS.map(d=>`<button class="mini-day ${state.view===d.id?'selected':''}" type="button" data-day="${d.id}"><span class="mini-num">D${d.id}</span><span class="mini-name">${escapeHTML(d.short)}</span><span>${dateLabel(d.id)}</span></button>`).join('');
}
function renderSpotList(){
  $('city-filters').innerHTML=[['all','全部'],...Object.entries(CITY_NAMES)].map(([id,name])=>`<button class="city-filter ${state.city===id?'selected':''}" type="button" data-city="${id}" aria-pressed="${state.city===id}">${name}</button>`).join('');
  const spots=visibleSpots().filter(s=>s.role!=='reference');
  $('spot-list').innerHTML=spots.length?spots.map(s=>`<button class="spot-card ${s.required?'required':''}" type="button" data-spot="${s.id}" aria-label="查看${escapeHTML(s.name)}介绍"><div class="spot-card-meta"><span class="card-num">${String(s.num).padStart(2,'0')}</span><span>${CITY_NAMES[s.city]}</span><span>${spotRoleLabel(s)}</span></div><b>${escapeHTML(s.name)}</b><p>${escapeHTML(s.summary)}</p><div class="card-bottom"><span>${escapeHTML(s.duration)}</span><span>查看介绍 ↗</span></div></button>`).join(''):`<p class="empty-list">${getDay()&&!state.keyword?'这一天以停留、转场和入住为主，具体景点安排尚未确认。':'没有匹配的景点，换个关键词或切回全部试试。'}</p>`;
}
function render(){
  renderNav();renderPanel();renderSpotList();updateMarkers();updateRoutes();
  const d=getDay();$('map-title').textContent=d?`D${d.id} · ${d.city}`:state.view==='nation'?'全国路线':'湖北全程';
  $('map-subtitle').textContent=d?d.short:'武汉 — 荆州 — 宜昌';
  $('map-date').textContent=d?`${dateLabel(d.id)} · ${LUNAR[d.id-1]}${d.id===5?' · '+(state.planConfirmed?'':'预览 · ')+PLANS[state.plan].label:''}`:'长江沿岸 · 八天七晚';
  $('nation-view').textContent=state.view==='nation'?'返回湖北':'全国路线';
  $('hotel-toggle').setAttribute('aria-pressed',String(state.hotels));$('hotel-toggle').textContent=state.hotels?'隐藏住宿':'显示住宿';
}
function selectDay(view){
  state.view=view;state.selected=null;state.selectedHotel=null;state.city='all';state.keyword='';$('spot-search').value='';render();fitView();
  const button=$('day-nav').querySelector(`[data-day="${view}"]`);if(button)button.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
}
function showSpot(id){
  const s=SPOT_BY_ID[id];if(!s)return;state.selected=id;updateMarkers();map.flyTo(s.point,13,{duration:.65});
  const dayLinks=s.days.map(d=>`<button class="dialog-day" type="button" data-dialog-day="${d}">D${d} · ${dateLabel(d)}</button>`).join('');
  $('dialog-content').innerHTML=`<div class="dialog-kicker"><span class="dialog-num">${s.num}</span><span>${CITY_NAMES[s.city]}</span><span>${spotRoleLabel(s)}</span></div><h2 id="dialog-title">${escapeHTML(s.name)}</h2><p class="dialog-intro">${escapeHTML(s.intro)}</p><dl class="dialog-facts"><dt>地点</dt><dd>${escapeHTML(s.address)}</dd><dt>建议停留</dt><dd>${escapeHTML(s.duration)}</dd><dt>${s.role==='alternate'?'可考虑日期（未确认）':'行程日期'}</dt><dd>${dayLinks}</dd></dl><section class="dialog-section"><h3>为什么值得去</h3><p>${escapeHTML(s.why)}</p></section><section class="dialog-section"><h3>亲子提示</h3><p>${escapeHTML(s.tip)}</p></section><p class="opening-note">${s.id==='tower'?'按远观安排，不进入黄鹤楼景区、不登楼；地图标注的是地标位置，具体观察点待选。':s.role==='reference'?'进出车站与车次以购票结果为准；本页为交通方位参考。':OPEN_NOTE}</p><div class="source-links"><a href="${escapeHTML(s.source)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.label)} ↗</a></div>`;
  if(!$('spot-dialog').open)$('spot-dialog').showModal();$('dialog-close').focus();
}
let toastTimer;
function toast(text){$('toast').textContent=text;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2500);}
function tripText(){return '江城到三峡 · 2027 春节行旅\n2月5日除夕出发，2月12日返回 · 8天7晚\n武汉2晚 → 荆州1晚 → 宜昌3晚 → 武汉1晚\n\n'+DAYS.map(d=>{const p=d.id===5?PLANS[state.plan]:null;const h=d.hotel?HOTELS[d.hotel]:null;return `D${d.id} ${dateLabel(d.id)} ${LUNAR[d.id-1]}｜${d.title}\n${p?(state.planConfirmed?p.label+'：'+p.title+'\n'+p.summary:'两坝一峡 / 三峡大坝 · 二选一，待你选择'):d.summary}\n交通：${p?(state.planConfirmed?p.transport:'游船或自驾，随最终选择确定'):d.transport}\n${h?'住宿：'+h.name+'（'+h.status+'）'+'\n'+h.note:'当天返回北京，无新增住宿'}`;}).join('\n\n')+'\n\n住宿均已订；时间为估计，车次与春节景区安排仍待确认。';}
async function copyTrip(){
  const text=tripText();let ok=false;
  try{await navigator.clipboard.writeText(text);ok=true;}catch{const el=document.createElement('textarea');el.value=text;el.style.cssText='position:fixed;left:-9999px';document.body.append(el);el.select();ok=document.execCommand('copy');el.remove();}
  toast(ok?'行程已复制，可以发给家人':'复制未成功，请使用页面文字');
}
document.addEventListener('click',(event)=>{
  const button=event.target.closest('button');if(!button)return;
  if(button.dataset.day!==undefined){const v=button.dataset.day;selectDay(v==='all'?'all':Number(v));}
  if(button.dataset.spot)showSpot(button.dataset.spot);
  if(button.dataset.hotel)showHotel(button.dataset.hotel);
  if(button.dataset.plan){state.plan=button.dataset.plan;state.planConfirmed=true;state.selected=null;try{localStorage.setItem('hubei-trip-plan',state.plan);}catch{}render();fitView();}
  if(button.dataset.city){state.city=button.dataset.city;renderSpotList();updateMarkers();}
  if(button.dataset.dialogDay){$('spot-dialog').close();selectDay(Number(button.dataset.dialogDay));}
});
$('nation-view').addEventListener('click',()=>selectDay(state.view==='nation'?'all':'nation'));
$('hotel-toggle').addEventListener('click',()=>{state.hotels=!state.hotels;render();});
$('fit-view').addEventListener('click',fitView);
$('retry-tiles').addEventListener('click',()=>addTiles());
$('spot-search').addEventListener('input',(e)=>{state.keyword=e.target.value.trim();renderSpotList();updateMarkers();});
$('copy-trip').addEventListener('click',copyTrip);
$('dialog-close').addEventListener('click',()=>$('spot-dialog').close());
$('spot-dialog').addEventListener('click',(e)=>{if(e.target===$('spot-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
new ResizeObserver(()=>map.invalidateSize()).observe($('map'));
render();map.fitBounds([[30.29,110.99],[30.90,114.46]],{padding:[12,32]});
