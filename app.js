'use strict';

const $ = (id) => document.getElementById(id);
const escapeHTML = (text = '') => String(text).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CITY_NAMES = { wuhan:'武汉', jingzhou:'荆州', yichang:'宜昌' };
const CITY_POINTS = { wuhan:[30.575,114.315], jingzhou:[30.352,112.190], yichang:[30.697,111.286] };
const CITY_NIGHTS = { wuhan:'2 晚 + 1 晚', jingzhou:'1 晚', yichang:'3 晚' };
const LUNAR = ['除夕','初一','初二','初三','初四','初五','初六','初七'];
const TRAIN_OPTIONS={outbound:{date:'2月5日',direction:'北京 → 武汉',preferred:'G339',backup:'G381'},inbound:{date:'2月12日',direction:'武汉 → 北京',preferred:'G348',backup:'G320'}};
const trainDescription=(key)=>{const t=TRAIN_OPTIONS[key];return `${t.direction} · 高铁车次暂定：优先${t.preferred}，备选${t.backup}；车站、时刻与车次开行以最终购票信息为准。`;};
const OPEN_NOTE = '2027 年春节开放、预约及演出安排尚待官方公布，出发前请再确认。';
const spot = (id,num,name,city,point,days,duration,summary,intro,address,why,tip,source,label,role='main') => ({id,num,name,city,point,days,duration,summary,intro,address,why,tip,source,label,role});
const SPOTS = [
  spot('station',1,'武汉站','wuhan',[30.6097,114.4241],[1,8],'交通参考','去返高铁候选车次的车站方位参考。',`武汉站是武汉的主要高铁车站之一，可以换乘地铁进城。${trainDescription('outbound')} ${trainDescription('inbound')} 这里的G348是返程高铁车次，与宜昌G348三峡公路不同。地图标注武汉站的参考位置，具体车站仍以实际购票信息为准。`,'武汉市洪山区 · 武汉站参考区域','先了解车站与市区的关系，安排进出城的时间。','带孩子和行李时，为出站、换乘和用餐留出余量。','https://www.12306.cn/','铁路 12306','reference'),
  spot('museum',2,'湖北省博物馆','wuhan',[30.5640058,114.3599758],[2],'2–3 小时','从编钟与越王勾践剑认识荆楚。','湖北省博物馆位于东湖之畔，曾侯乙编钟、越王勾践剑等馆藏让楚地历史变得具体。可以先挑重点展厅，带孩子边看边讲，不必一次走完所有展览。编钟演奏是否开放及具体场次，请以当时的官方公告为准。','武汉市武昌区东湖路 160 号','国宝与楚文化集中在一处，是这趟湖北旅行的好起点。','先选孩子感兴趣的两三件文物，参观中间留时间坐下休息。','http://www.hbww.org/','湖北省博物馆官网','alternate'),
  spot('donghu',3,'东湖听涛','wuhan',[30.5651328,114.3689100],[2],'1–1.5 小时','看完省博，沿湖走一段。','听涛是东湖的滨湖游览区域，湖岸步道、亭阁与开阔水面很适合慢慢散步。看完省博后可以根据天气接一段短步行，把行程留得松一些。地图标的是听涛区域参考位置，入园和停车仍需按现场指引选择。','武汉东湖生态旅游风景区 · 听涛区域','比继续赶景点轻松，给大人和孩子都留一点户外时间。','冬天湖边有风，选一段平缓步道即可，不必绕湖走很久。','https://www.wuhan.gov.cn/','武汉市人民政府','alternate'),
  spot('tower',4,'黄鹤楼 · 远观（不入园）','wuhan',[30.5470810,114.2970471],[1],'30–45 分钟（远观）','远观黄鹤楼，不入园、不登楼。','黄鹤楼位于武昌蛇山，是江南三大名楼之一，现有楼体于 1985 年重建。这趟行程安排在 2 月 5 日远观，不入园、不登楼。地图标注的是楼的位置参考，具体远观地点与时间按高铁抵达情况再选择。','武汉市武昌区蛇山 · 地标位置参考，远观地点待选','从远处看江城地标，安排一段短散步即可。','不进入景区，不安排登楼；抵达后按实际时间留一段短散步。','http://www.cnhhl.com/','黄鹤楼公园官网'),
  spot('bridge',5,'武汉长江大桥 · 桥头与江边短逛','wuhan',[30.5517920,114.2834570],[3],'约1小时，按体力调整','在江边看新中国第一座长江大桥。','武汉长江大桥于 1957 年通车，是长江上第一座公路铁路两用桥。它把龟山与蛇山连接起来，桥头和江边都有观看桥梁的角度。安排在2月7日上午，在桥头、江边看一看并短走一段，再办理退房和午饭，预计下午取车后前往荆州。具体散步路段按天气、现场通行和体力决定。','武汉长江两岸之间 · 桥梁位置参考，桥头或沿江路段现场选择','桥梁、江水与两岸山势，组成武汉最有辨识度的景观。','桥上风通常更明显，带低龄孩子也可以选择江边远观。','https://www.hubei.gov.cn/','湖北省人民政府'),
  spot('oldtown',6,'荆州古城墙 · 东门宾阳楼','jingzhou',[30.3502871,112.2104491],[4],'1.5–2 小时','登城、看护城河，慢慢进入楚地。','荆州古城墙、城门与护城河保留了古城的格局，东门宾阳楼是其中有代表性的地点。荆州段的主安排是古城墙，暂放在 2 月 8 日上午，适配前一晚抵达的节奏。登城开放范围以现场公告为准，不必走完整圈。','荆州市荆州区 · 古城东门宾阳楼','沿城墙与护城河走一段，感受荆州的历史轮廓。','城墙台阶不一定平整，想轻松一些就以城门和护城河周边为主。','https://www.hubei.gov.cn/jmct/hbgk/202604/t20260412_5912206_5.shtml','湖北省人民政府 · 荆州'),
  spot('jzmuseum',7,'荆州博物馆','jingzhou',[30.3556235,112.1745154],[4],'1.5–2 小时','漆器、简牍与楚秦汉的生活。','荆州博物馆的楚秦汉漆木器、简牍和丝织品，是理解当地历史的重要线索。这里保留景点介绍，作为未确认备选。它没有被安排进默认行程，也不会代替古城墙；是否参观，需要你决定后再加入。','荆州市荆州区荆中路 166 号','荆州出土文物让楚文化从概念变成具体的生活用品。','参观前可以先讲一点楚国故事，把注意力放在几件好理解的文物上。','http://www.jzmsm.org/','荆州博物馆官网','alternate'),
  spot('riverpark',8,'宜昌江滨公园','yichang',[30.6935,111.2915],[4,6],'40–60 分钟','到达之后，不赶路的江边散步。','宜昌沿江有连续的公共休闲空间，江滨公园是市区散步的一个选择。到达当天如果还早，可以沿江走一小段；如果三峡人家当天遇到天气或体力问题，也可以把江边散步与酒店休息作为替代。这里标注的是公园参考区域。','宜昌市西陵区沿江大道 · 江滨公园区域','让山水行程之间有一段不需要买票和赶时间的休息。','选有照明、平缓的步道，遇到湿滑台阶就绕开。','https://www.yichang.gov.cn/','宜昌市人民政府','alternate'),
  spot('lock',9,'葛洲坝船闸','yichang',[30.7379884,111.2750341],[5],'随游船安排','看船如何随水位升降。','葛洲坝水利枢纽的船闸帮助船舶跨越水位差。乘坐两坝一峡游船时，可以按航线安排观察过闸过程，把抽象的水利工程变成直观体验。地图用水利枢纽作为参考点；船闸是运行区域，游览方式及是否经过以船票产品为准。','宜昌市西陵区 · 葛洲坝枢纽参考位置','船随水位变化，是孩子很容易理解的工程体验。','在船舱内也可以观察；甲板有风时不必一直站在外面。','https://www.ctg.com.cn/','中国长江三峡集团'),
  spot('gorge',10,'西陵峡','yichang',[30.7768,111.1332],[5],'随游船安排','在船上进入峡江山水。','西陵峡是长江三峡的一部分，沿江山势、支流和村落构成了层次丰富的峡谷景观。两坝一峡航线可从水面观看其中的江段，具体经过范围以购买的产品为准。它在本页代表沿江景观，不是一处可以按这个点位直接进入的独立景区入口。','宜昌西陵峡江段 · 地图参考位置','这趟旅行中，从城市走入峡江的主要风景段。','冬天江上有风，船舱与甲板交替观看，安排好孩子的休息。','https://www.hubei.gov.cn/hbfb/szsm/202603/t20260306_5886290.shtml','湖北省人民政府 · 两坝一峡'),
  spot('dam',11,'三峡大坝 · 坛子岭','yichang',[30.8346135,111.0192825],[5],'坝区约 2–3 小时','从观景平台理解工程的尺度。','三峡大坝旅游区设有坛子岭、185 平台等观景区域，可以从不同角度观看坝体与船闸。选择大坝方案时，自驾前往游客接待区域，再按景区安排换乘游览。地图标注坛子岭参考位置，实际停车、换乘和开放路线应以当日公告为准。','宜昌市夷陵区三斗坪镇 · 三峡大坝旅游区','大尺度的水利工程，适合把地理与工程知识放在一起看。','观景平台可能有风，景区换乘和排队也要计算在总时间里。','https://www.ctg.com.cn/','中国长江三峡集团'),
  spot('renjia',12,'三峡人家','yichang',[30.7867376,111.1484975],[6],'3–4 小时','龙津溪、吊脚楼与土家风情。','三峡人家将峡江风光、溪谷与土家文化场景结合起来，龙津溪和沿溪吊脚楼是其中有代表性的游览内容。可以按体力选择水边与溪谷区域，交通、索道和演出场次以景区安排为准。冬天如果天气不理想，保留酒店休息的替代方案。','宜昌市夷陵区三斗坪镇 · 三峡人家景区参考位置','在看过大坝或峡江之后，换一个更接近当地生活的角度。','步行和台阶较多，别把所有区域都设为必去，中途留出休息。','http://www.sanxiarenjia.com/','三峡人家官网'),
  spot('hankou',13,'汉口江滩','wuhan',[30.5932,114.3010],[7],'约 1 小时','回到武汉，给傍晚留一段江风。','汉口江滩是武汉沿江的公共休闲区域，江面与对岸城市景观适合边走边看。2 月 11 日回武汉后的主安排是逛汉口，江滩是这个区域的参考地点之一。具体走哪一段可以现场选择，不需要把每个参考点都当成必须打卡。','武汉市江岸区沿江大道 · 汉口江滩参考区域','从峡江回到江城，给旅行留一个轻松的尾声。','冬天不必长时间站在江边，选一段平缓、有照明的步道即可。','https://www.wuhan.gov.cn/','武汉市人民政府'),
  spot('lihuangpi',14,'黎黄陂路','wuhan',[30.5893019,114.2952376],[7],'40–60 分钟','老建筑与街角，慢慢逛汉口。','黎黄陂路及周边街区保留着一批近代历史建筑，红砖、拱窗与街巷尺度带来不同于武昌的城市体验。可以与汉口江滩搭配短途步行，看看建筑、找个地方吃饭。春节店铺是否营业各不相同，不把某一家餐厅当作行程的唯一选择。','武汉市江岸区黎黄陂路','最后一晚换个街区，补一点汉口的城市气质。','有些路段仍有车辆，慢走即可；老建筑的内部开放情况各不相同。','https://www.wuhan.gov.cn/','武汉市人民政府'),
  spot('g348',15,'G348 三峡公路 · 宜昌核心自驾','yichang',G348_ROUTE.mid,[5],'半天—1天，按停靠安排','沿西陵峡北岸慢慢开，这段路是宜昌最重点。','G348三峡公路宜昌景观走廊从夷陵区港虹路一带延伸到西陵长江大桥北岸，官方介绍长度约39.6公里，串联峡江、山体与地质科普景观。宜昌段以这条自驾路为核心，先放在2月9日，天气需要时可与2月10日的自由日对调。停靠只选少量正规观景区域；听风谷、明月台、0.618服务区只是可参考的停靠名称，不要求全部打卡。父母可一起坐车、只参加部分路段，也可留在酒店休息或各自安排。','宜昌市夷陵区 · 港虹路—西陵长江大桥北岸景观走廊','在车上就能看峡江风景，停靠范围和步行量可以按各人的体力调整。','白天驾驶，选择正规停车区域。地图实线为国道路段参考，虚线为衔接示意；具体行驶路线以当日路况和导航为准。','https://jtt.hubei.gov.cn/glj/zwdt/szdt/yc/202309/t20230906_4827655.shtml','湖北省交通运输厅 · G348'),

];
SPOTS.find(s=>s.id==='tower').required=true;
SPOTS.find(s=>s.id==='g348').core=true;
for(const s of SPOTS.filter(s=>['lock','gorge','dam','renjia'].includes(s.id))){s.role='alternate';s.days=s.id==='dam'?[5,6]:[6];}
SPOTS.find(s=>s.id==='gorge').why='游船可以从水面看西陵峡，是G348自驾之外的一种备选体验。';
SPOTS.find(s=>s.id==='renjia').summary='溪谷与土家风情，按兴趣和体力作为备选。';
SPOTS.filter(s=>['hankou','lihuangpi'].includes(s.id)).forEach(s=>{s.role='main';s.areaReference=true;});
const spotRoleLabel=(s)=>s.core?'宜昌最重点':s.required?'必去 · 远观':s.id==='oldtown'?'荆州主安排':s.areaReference?'汉口参考点':s.role==='alternate'?'未确认备选':s.role==='reference'?'交通参考':'行程地点';
const SPOT_BY_ID = Object.fromEntries(SPOTS.map(s=>[s.id,s]));
const HOTELS = {
  wuhan:{name:'武汉万达瑞华',point:[30.5548458,114.3420450],address:'武汉市武昌区东湖路 138 号',status:'已订',note:'2 月 5—7 日 · 2 晚 · 行政房 2 间，含双早与行政酒廊权益'},
  jingzhou:{name:'荆州万枫酒店（古城万达店）',point:[30.345071583760376,112.2145475254351],address:'荆州市荆州区北京西路 638 号',status:'已订',note:'2 月 7—8 日 · 1 晚 · 2 间房，每间含双早',source:'https://hk.trip.com/hotels/jingzhou-hotel-detail-39286556/fairfield-by-marriott-jingzhou/'},
  yichang:{name:'宜昌外滩雅高美爵',point:[30.661835,111.330423],address:'宜昌市沿江大道 188-9 号',status:'已订',note:'2 月 8—11 日 · 3 晚 · 高级大床房含双早；豪华大床房不含早餐'},
  last:{name:'武汉站杨春湖亚朵酒店',point:[30.621081595865174,114.40900840607951],address:'武汉市洪山区友谊大道 1388 号 5 号楼',status:'已订',note:'2 月 11—12 日 · 1 晚 · 高级城景大床房 2 间，含早餐与免费送站'},
};
const DAYS = [
  {id:1,title:'抵达武汉，远观黄鹤楼',city:'北京 → 武汉',short:'黄鹤楼远观',summary:'高铁抵达武汉后安排远观黄鹤楼，不进入景区、不登楼。具体时段按到达时间安排，再入住休息与用餐。',transport:trainDescription('outbound')+' 市内用地铁或打车。',main:['station','tower'],alt:[],hotel:'wuhan',note:'去程优先G339，备选G381，均为暂定。黄鹤楼远观地点与时段按最终到站时间安排，不预排入园。'},
  {id:2,title:'省博／东湖一带，轻松选组合',city:'武汉',short:'省博 / 东湖备选',summary:'这一天集中考虑省博与东湖这一片，按预约、天气和体力选一个或组合游览，给吃饭与酒店休息留时间。具体参观项目尚未确认。',transport:'武汉市内 · 地铁或打车；省博、东湖为备选组合。',main:[],alt:['museum','donghu'],hotel:'wuhan',note:'具体是否入馆以预约和开放信息为准。长江大桥安排在7号上午，5号仍按黄鹤楼远观。'},
  {id:3,title:'上午长江大桥，下午取车去荆州',city:'武汉 → 荆州',short:'大桥 / 取车转场',summary:'上午在长江大桥桥头、江边短走约1小时，午间办理退房、吃饭，行李可先寄存。预计下午取到租车后带上行李，再自驾去荆州，晚上入住万枫休息。',transport:'上午武汉市内步行、地铁或打车；预计下午取车后，武汉 → 荆州自驾约3–3.5小时，春节再留车流余量。',main:['bridge'],alt:[],hotel:'jingzhou',note:'取车时间暂按7号下午，门店与具体时刻未定。桥头散步路段按现场选择；荆州古城墙放在8号上午。'},
  {id:4,title:'荆州古城墙，随后前往宜昌',city:'荆州 → 宜昌',short:'荆州古城墙',summary:'在万枫酒店吃早餐后，上午逛荆州古城墙，之后自驾前往宜昌，入住休息。',transport:'荆州 → 宜昌 · 自驾约 1.5–2 小时。',main:['oldtown'],alt:['jzmuseum','riverpark'],hotel:'yichang',note:'古城墙是荆州主安排；博物馆仅作未确认备选，不计入默认行程。'},
  {id:5,title:'G348 三峡公路，沿江慢自驾',city:'宜昌 · G348',short:'G348 核心自驾',summary:'宜昌最重点是G348：白天沿西陵峡北岸慢慢开，挑一两处合适的正规观景区停靠，按体力决定开多远，再回美爵休息。',transport:'美爵酒店往返 G348 景观走廊 · 自驾；国道景观段约39.6公里，含市区衔接与停靠可预留一天。',main:['g348'],alt:['dam'],hotel:'yichang',note:'先放在2月9日；遇到不合适的天气，可与10日自由安排对调。大坝只作沿途备选，G348始终是重点。',family:'你们以G348自驾为重点。父母可以同车、只参加部分路段，也可以留酒店休息或各自活动，出游成员到时再定。'},
  {id:6,title:'自由安排，可整天酒店休息',city:'宜昌',short:'酒店休息 / 备选',summary:'这一天留白，可以整天在美爵休息，也可以按各人的兴趣和体力分开活动。两坝一峡、三峡大坝、三峡人家都只作备选，没有全员必去项。',transport:'酒店休息无需转场；若各自外出，交通按所选备选项目安排。',main:[],alt:['riverpark'],hotel:'yichang',note:'可以留出完整的一天酒店休息。备选活动按天气和体力选择，不必把一天填满。',family:'父母可以整天在酒店休息，你们也可以休息或各自选一项备选活动，行程无需全员同步。'},
  {id:7,title:'回武汉，下午还车与汉口短逛',city:'宜昌 → 武汉 · 汉口',short:'还车 / 汉口短逛',summary:'上午从宜昌出发，给预计下午还车留足车程余量。回武汉后安排汉口短逛，可考虑放在还车后的傍晚，具体先后顺序按还车门店位置再排。晚上入住武汉站杨春湖亚朵。',transport:'宜昌 → 武汉自驾常规约4–5小时，按预计11号下午还车倒推出发时间，春节增加余量；汉口步行、地铁或打车。',main:['hankou','lihuangpi'],alt:[],hotel:'last',note:'预计11号下午还车，门店与具体时刻未定；江滩、黎黄陂路是汉口参考点，可选一段短逛，不要求全部打卡。'},
  {id:8,title:'回北京，留一点余味',city:'武汉 → 北京',short:'高铁返京',summary:'高铁回北京，八天七晚到这里结束。',transport:trainDescription('inbound'),main:['station'],alt:[],hotel:null,note:'返程高铁暂定优先G348，备选G320。G348车次与宜昌G348国道是不同交通项目；按实际购票与酒店送站安排出发。'},
];
const PLANS = {
  rest:{label:'酒店休息',title:'酒店休息 / 自由安排',duration:'全天留白',main:[],summary:'可以整天酒店休息，也可以各自做一点轻松活动。没有必须参加的景区安排。',transport:'休息无需转场，短途散步按天气和体力决定。'},
  cruise:{label:'两坝一峡',title:'两坝一峡 · 备选游船',duration:'通常约1天',main:['lock','gorge'],summary:'若想从水面看葛洲坝过闸和西陵峡，可以预览游船作为备选。部分产品还包含大坝，按所购产品确认，和单独大坝出游方式择一即可。',transport:'游船 + 产品内接驳；具体集合点与航线以所购产品为准。'},
  dam:{label:'三峡大坝',title:'三峡大坝 · 备选',duration:'往返预留半天',main:['dam'],summary:'想看水利工程时可自驾去大坝，再按景区安排换乘。仅作为备选，不与G348绑定为必须完成的组合。',transport:'自驾 + 景区接驳；坝区停留约2–3小时，往返预留半天。'},
  renjia:{label:'三峡人家',title:'三峡人家 · 备选',duration:'往返约半天—1天',main:['renjia'],summary:'想看溪谷、吊脚楼与土家风情时可选择三峡人家。步行和台阶较多，各人可按体力决定是否参加。',transport:'自驾，市区单程约1–1.5小时；景区交通另按当日安排。'},
};
let rememberedPlan='rest';
try{const stored=localStorage.getItem('hubei-trip-free-day-preview');if(Object.hasOwn(PLANS,stored))rememberedPlan=stored;}catch{}
const state = {view:'all',plan:rememberedPlan,hotels:true,city:'all',keyword:'',selected:null,selectedHotel:null};

const dateLabel = (id) => `2月${id+4}日`;
const getDay = () => typeof state.view==='number' ? DAYS[state.view-1] : null;
const mainIds = (d) => d.id===6 ? PLANS[state.plan].main : d.main;
const visibleSpots = () => {
  const d=getDay(); const ids=d?[...mainIds(d),...d.alt]:SPOTS.map(s=>s.id);
  return [...SPOTS].sort((a,b)=>Number(!!b.core)-Number(!!a.core)).filter(s=>ids.includes(s.id)&&(state.city==='all'||s.city===state.city)&&(!state.keyword||`${s.name}${s.summary}${s.intro}`.includes(state.keyword)));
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
      const html=`<span class="spot-pin ${alt?'alt':''} ${s.core?'core':''} ${s.required?'must':''} ${state.selected===s.id?'selected':''}">${s.core?'G348':s.num}</span>`;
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
  if(d.id===3)return[HOTELS.wuhan.point,SPOT_BY_ID.bridge.point,HOTELS.jingzhou.point||CITY_POINTS.jingzhou];
  if(d.id===4)return[HOTELS.jingzhou.point||CITY_POINTS.jingzhou,SPOT_BY_ID.oldtown.point,HOTELS.yichang.point];
  if(d.id===7)return[HOTELS.yichang.point,SPOT_BY_ID.hankou.point,SPOT_BY_ID.lihuangpi.point,HOTELS.last.point];
  if(d.id===5)return[HOTELS.yichang.point,...G348_ROUTE.points];
  if(d.id===6&&state.plan==='cruise')return spots;
  if(d.id===6)return[HOTELS.yichang.point,...spots];
  return spots;
}
function drawG348(weight=4.5){
  for(const segment of G348_ROUTE.segments){
    if(segment.kind==='core'){
      L.polyline(segment.points,{color:'#fffdf6',weight:weight+3,opacity:.9,interactive:false,lineCap:'round'}).addTo(routeLayer);
      L.polyline(segment.points,{color:'#245d4f',weight,opacity:1,interactive:true,lineCap:'round'}).bindTooltip('G348 · 宜昌最重点').on('click',()=>showSpot('g348')).addTo(routeLayer);
    }else{drawLine(segment.points,'access',true,2);}
  }
}
function updateRoutes(){
  routeLayer.clearLayers();let legend='';
  if(state.view==='all'){
    drawLine([...bowed(CITY_POINTS.wuhan,CITY_POINTS.jingzhou,-.075),...bowed(CITY_POINTS.jingzhou,CITY_POINTS.yichang,-.065).slice(1)]);
    drawLine(bowed(CITY_POINTS.yichang,CITY_POINTS.wuhan,.17),'return',true,2.5);
    drawG348(3.5);
    legend='<div class="legend-row"><span class="legend-line"></span>去程 · 武汉 → 荆州 → 宜昌</div><div class="legend-row"><span class="legend-line return"></span>返程 · 宜昌 → 武汉</div><div class="legend-row"><span class="legend-line core"></span>宜昌最重点 · G348 自驾</div>';
  }else if(state.view==='nation'){
    drawLine(bowed([39.8949,116.315],SPOT_BY_ID.station.point,-.15),'main',true,2.5);
    drawLine(bowed(SPOT_BY_ID.station.point,[39.8949,116.315],.14),'return',true,2);
    drawLine([CITY_POINTS.wuhan,CITY_POINTS.jingzhou,CITY_POINTS.yichang],'main',false,2);drawG348(3);
    legend='<div class="legend-row"><span class="legend-line"></span>去程高铁暂定：G339优先 / G381</div><div class="legend-row"><span class="legend-line return"></span>返程高铁暂定：G348优先 / G320</div><div class="legend-row"><span class="legend-line core"></span>宜昌核心 · G348国道自驾</div>';
  }else{
    const d=getDay(),points=routePoints();
    if(d.id===3){
      drawLine([HOTELS.wuhan.point,SPOT_BY_ID.bridge.point],'access',true,2);
      drawLine([HOTELS.wuhan.point,HOTELS.jingzhou.point],'main',false,3);
      legend='<div class="legend-row"><span class="legend-line alt"></span>上午大桥 · 市内短逛参考</div><div class="legend-row"><span class="legend-line"></span>预计下午取车 → 自驾荆州</div>';
    }else if(d.id===5){
      drawLine([HOTELS.yichang.point,G348_ROUTE.start],'access',true,2);drawG348(5);
      legend='<div class="legend-row"><span class="legend-line core"></span>G348 · 宜昌最重点</div><div class="legend-row"><span class="legend-line alt"></span>酒店与道路衔接参考</div>';
    }else if(d.id===6){
      if(points.length>1)drawLine(points,'access',true,2);
      legend=state.plan==='rest'?'<div class="legend-row">自由日 · 可整天酒店休息</div>':`<div class="legend-row"><span class="legend-line alt"></span>备选预览 · ${escapeHTML(PLANS[state.plan].label)}</div>`;
    }else{
      if(points.length>1)drawLine(points,d.id===7?'return':'main');
      legend=`<div class="legend-row"><span class="legend-line ${d.id===7?'return':''}"></span>${escapeHTML(d.city)} · 当日示意</div>`;
      if(d.id===1)legend+='<div class="legend-row">黄鹤楼 · 远观，不入园</div>';
    }
  }
  $('map-legend').innerHTML=legend+'<p class="legend-caption">线路参考 · 非导航 · 地点和G348路线可点击</p>';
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
function spotRow(id,alt=false){const s=SPOT_BY_ID[id];return `<button class="story-spot ${alt?'optional':''}" type="button" data-spot="${id}"><span class="num">${s.num}</span><span class="spot-name">${escapeHTML(s.name)}${s.core?' <em class="core-tag">最重点</em>':s.required?' <em class="required-tag">必去</em>':''}</span><span class="duration">${escapeHTML(s.duration)}</span><span class="arrow">↗</span></button>`;}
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
  $('panel-intro').textContent=d?'交通与停留时间均为估计，参与成员按当天体力灵活安排。':'武汉 2 晚 → 荆州 1 晚 → 宜昌 3 晚 → 武汉 1 晚。四段住宿均已订；宜昌最重点是G348，其他景点只作备选。';
  if(!d){
    const legs=[['武汉','2 晚','5号远观黄鹤楼；6号省博／东湖备选组合，7号上午看长江大桥。',2],['荆州','1 晚','7号上午大桥、预计下午取车转场，晚住万枫；8号早餐后逛古城墙。',3],['宜昌','3 晚','G348最重点；另一完整日可酒店休息，景区只作备选。',5],['武汉','1 晚','11号上午回武汉，预计下午还车并安排汉口短逛；12号高铁返京。',7]];
    $('day-detail').innerHTML='<p class="overview-intro">沿江慢游，宜昌把时间优先留给G348。父母可以只参加部分活动、分开安排或酒店休息。</p>'+legs.map((l,i)=>`<div class="overview-leg"><span class="leg-number">${i+1}</span><div><h3>${l[0]}<small>${l[1]}</small></h3><p>${l[2]}</p><button type="button" data-day="${l[3]}">查看这段行程 ↗</button>${hotelCard(DAYS[l[3]-1])}</div></div>`).join('');
  }else{
    const preview=d.id===6?PLANS[state.plan]:null;
    const picker=preview?`<details class="optional-activities" ${state.plan==='rest'?'':'open'}><summary>可选活动 · 只作备选</summary><p class="candidate-note">这里可以预览一个活动，也可以选择整天休息。父母可自行选择是否参加，预览不代表全员行程。</p><div class="plan-picker" role="group" aria-label="自由日的备选活动预览">${Object.entries(PLANS).map(([id,p])=>`<button type="button" data-plan="${id}" class="plan-button ${id===state.plan?'selected':''}" aria-pressed="${id===state.plan}"><b>${p.label}</b><small>${p.duration}</small></button>`).join('')}</div>${state.plan!=='rest'?`<p class="section-label alt">当前备选预览 · 可随时改回休息</p><p class="story-summary">${escapeHTML(preview.summary)}</p><div class="transport-note"><span>↗</span>${escapeHTML(preview.transport)}</div>${mainIds(d).map(id=>spotRow(id,true)).join('')}`:''}</details>`:'';
    $('day-detail').innerHTML=`<article class="day-story"><div class="story-meta"><span class="day-id">DAY ${String(d.id).padStart(2,'0')}</span><span>${dateLabel(d.id)}</span><span class="lunar">${LUNAR[d.id-1]}</span></div><h3>${escapeHTML(d.title)}${d.id===5?' <em class="core-tag">宜昌最重点</em>':''}</h3><p class="story-summary">${escapeHTML(d.summary)}</p><div class="transport-note"><span>↗</span>${escapeHTML(d.transport)}</div>${d.family?`<div class="family-note"><b>父母可分开安排</b><p>${escapeHTML(d.family)}</p></div>`:''}${d.id!==6&&mainIds(d).length?'<p class="section-label">'+(d.id===5?'核心自驾路线':d.id===7?'汉口主安排 · 区域参考点':'当天主安排')+'</p>'+mainIds(d).map(id=>spotRow(id)).join(''):''}${picker}${d.alt.length?'<details class="candidate-section"><summary>其他备选 · 由各人自由选择</summary><p class="candidate-note">仅保留介绍，不加入默认主线。</p>'+d.alt.map(id=>spotRow(id,true)).join('')+'</details>':''}${hotelCard(d)}<p class="day-note">${escapeHTML(d.note)}</p></article>`;
  }
  $('day-list').innerHTML=DAYS.map(d=>`<button class="mini-day ${state.view===d.id?'selected':''}" type="button" data-day="${d.id}"><span class="mini-num">D${d.id}</span><span class="mini-name">${escapeHTML(d.short)}</span><span>${dateLabel(d.id)}</span></button>`).join('');
}

function renderSpotList(){
  $('city-filters').innerHTML=[['all','全部'],...Object.entries(CITY_NAMES)].map(([id,name])=>`<button class="city-filter ${state.city===id?'selected':''}" type="button" data-city="${id}" aria-pressed="${state.city===id}">${name}</button>`).join('');
  const spots=visibleSpots().filter(s=>s.role!=='reference');
  $('spot-list').innerHTML=spots.length?spots.map(s=>`<button class="spot-card ${s.core?'core':''} ${s.required?'required':''}" type="button" data-spot="${s.id}" aria-label="查看${escapeHTML(s.name)}介绍"><div class="spot-card-meta"><span class="card-num">${String(s.num).padStart(2,'0')}</span><span>${CITY_NAMES[s.city]}</span><span>${spotRoleLabel(s)}</span></div><b>${escapeHTML(s.name)}</b><p>${escapeHTML(s.summary)}</p><div class="card-bottom"><span>${escapeHTML(s.duration)}</span><span>查看介绍 ↗</span></div></button>`).join(''):`<p class="empty-list">${getDay()&&!state.keyword?'这一天以停留、转场和入住为主，具体景点安排尚未确认。':'没有匹配的景点，换个关键词或切回全部试试。'}</p>`;
}
function render(){
  $('train-options').innerHTML=Object.values(TRAIN_OPTIONS).map(t=>`<div class="train-option"><span class="train-date">${t.date} ${t.direction}</span><span><b>高铁 ${t.preferred}</b> 优先 · ${t.backup} 备选</span><em>暂定</em></div>`).join('');
  renderNav();renderPanel();renderSpotList();updateMarkers();updateRoutes();
  const d=getDay();$('map-title').textContent=d?`D${d.id} · ${d.city}`:state.view==='nation'?'全国路线':'湖北全程';
  $('map-subtitle').textContent=d?d.short:'武汉 — 荆州 — 宜昌';
  $('map-date').textContent=d?`${dateLabel(d.id)} · ${LUNAR[d.id-1]}${d.id===5?' · G348核心自驾':d.id===6?' · '+(state.plan==='rest'?'自由休息':'备选预览 · '+PLANS[state.plan].label):''}`:'长江沿岸 · 八天七晚';
  $('nation-view').textContent=state.view==='nation'?'返回湖北':'全国路线';
  $('hotel-toggle').setAttribute('aria-pressed',String(state.hotels));$('hotel-toggle').textContent=state.hotels?'隐藏住宿':'显示住宿';
}
function selectDay(view){
  state.view=view;state.selected=null;state.selectedHotel=null;state.city='all';state.keyword='';$('spot-search').value='';render();fitView();
  const button=$('day-nav').querySelector(`[data-day="${view}"]`);if(button)button.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
}
function showSpot(id){
  const s=SPOT_BY_ID[id];if(!s)return;state.selected=id;updateMarkers();if(s.core){map.flyToBounds(G348_ROUTE.points,{padding:[45,55],maxZoom:12,duration:.65});}else{map.flyTo(s.point,13,{duration:.65});}
  const dayLinks=s.days.map(d=>`<button class="dialog-day" type="button" data-dialog-day="${d}">D${d} · ${dateLabel(d)}</button>`).join('');
  $('dialog-content').innerHTML=`<div class="dialog-kicker"><span class="dialog-num">${s.num}</span><span>${CITY_NAMES[s.city]}</span><span>${spotRoleLabel(s)}</span></div><h2 id="dialog-title">${escapeHTML(s.name)}</h2><p class="dialog-intro">${escapeHTML(s.intro)}</p><dl class="dialog-facts"><dt>地点</dt><dd>${escapeHTML(s.address)}</dd><dt>建议停留</dt><dd>${escapeHTML(s.duration)}</dd><dt>${s.role==='alternate'?'可考虑日期（未确认）':'行程日期'}</dt><dd>${dayLinks}</dd></dl><section class="dialog-section"><h3>为什么值得去</h3><p>${escapeHTML(s.why)}</p></section><section class="dialog-section"><h3>亲子提示</h3><p>${escapeHTML(s.tip)}</p></section><p class="opening-note">${s.core?'G348为宜昌最重点。实线为国道路段参考，虚线为衔接示意；出发前核实天气和道路通行，按正规停车指引停靠。父母可只参与部分活动或酒店休息。':s.id==='tower'?'按远观安排，不进入黄鹤楼景区、不登楼；地图标注的是地标位置，具体观察点待选。':s.role==='reference'?'进出车站与车次以购票结果为准；本页为交通方位参考。':OPEN_NOTE}</p><div class="source-links"><a href="${escapeHTML(s.source)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.label)} ↗</a></div>`;
  if(!$('spot-dialog').open)$('spot-dialog').showModal();$('dialog-close').focus();
}
let toastTimer;
function toast(text){$('toast').textContent=text;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2500);}
function tripText(){
  return '江城到三峡 · 2027 春节行旅\n2月5日除夕出发，2月12日返回 · 8天7晚\n武汉2晚 → 荆州1晚 → 宜昌3晚 → 武汉1晚\n宜昌最重点：G348自驾。父母可分开活动、部分同行或酒店休息。\n\n'+DAYS.map(d=>{
    const h=d.hotel?HOTELS[d.hotel]:null;
    const preview=d.id===6&&state.plan!=='rest'?`\n当前预览的备选活动（可调整，非全员必去）：${PLANS[state.plan].title}`:'';
    return `D${d.id} ${dateLabel(d.id)} ${LUNAR[d.id-1]}｜${d.title}\n${d.summary}\n交通：${d.transport}${d.family?'\n父母安排：'+d.family:''}${preview}\n${h?'住宿：'+h.name+'（'+h.status+'）'+'\n'+h.note:'当天返回北京，无新增住宿'}`;
  }).join('\n\n')+'\n\n宜昌备选（未确认，可各自选择）：两坝一峡 / 三峡大坝 / 三峡人家 / 江边短散步。可整天酒店休息，备选不绑定为全员行程。\n住宿均已订；时间为估计，车次、路况与春节景区安排出发前再确认。';
}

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
  if(button.dataset.plan){state.plan=button.dataset.plan;state.selected=null;try{localStorage.setItem('hubei-trip-free-day-preview',state.plan);}catch{}render();fitView();}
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
