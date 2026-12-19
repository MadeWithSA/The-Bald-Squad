// [ru,uz,en], тип, цена, минуты, описание
const d=(id,n,type,price,min,desc,fade=false)=>({id,n,type,price,min,desc,fade,img:`/img/styles/${id}.jpg`})
export default [
d(1,['Фейд','Fade','Fade'],'short',90000,45,['Плавный переход от нуля к длине','Noldan uzunlikka silliq o‘tish','Smooth blend from skin to length'],true),
d(2,['Кроп','Krop','French Crop'],'short',80000,40,['Короткий верх с прямой чёлкой','Qisqa tepa va tekis peshona','Short top with a blunt fringe']),
d(3,['Андеркат','Anderkat','Undercut'],'medium',90000,45,['Бритые бока и длинный верх','Yonlari olingan, tepasi uzun','Clipped sides, long top']),
d(4,['Помпадур','Pompadur','Pompadour'],'classic',110000,60,['Объём, уложенный вверх и назад','Yuqoriga va orqaga hajm','Volume swept up and back']),
d(5,['Ирокез','Irokez','Mohawk'],'medium',100000,50,['Яркий гребень по центру','O‘rtada baland chiziq','Bold central strip']),
d(6,['Боковой пробор','Yon tomonga','Side Part'],'classic',80000,40,['Аккуратный пробор набок','Yon tomonga tartibli ajratish','Neat parting to one side']),
d(7,['Стрижка под насадку','Mashinkada','Buzz Cut'],'short',50000,20,['Одна длина машинкой','Mashinkada bir xil uzunlik','One clipper length all over']),
d(8,['Квифф','Kviff','Quiff'],'medium',100000,50,['Приподнятая передняя прядь','Ko‘tarilgan old soch','Lifted front']),
d(9,['Текстурная челка','Teksturali','Textured Fringe'],'short',85000,40,['Рваная живая чёлка','Teksturali peshona sochi','Choppy, lively fringe']),
d(10,['Цезарь','Sezar','Caesar Cut'],'classic',70000,30,['Короткая ровная чёлка','Qisqa tekis peshona','Short even fringe']),
d(11,['Зачёс назад','Orqaga','Slick Back'],'classic',90000,40,['Гладко назад с помадой','Orqaga silliq taralgan','Sleek, pomaded back']),
d(12,['Топ кноут','Top Knot','Top Knot'],'medium',95000,45,['Пучок на макушке','Tepada tugun','Knot on the crown']),
d(13,['Тейпер фейд','Taper Fade','Taper Fade'],'short',90000,45,['Мягкий фейд у висков и шеи','Chakka va bo‘yinda yumshoq fade','Soft fade at temples and neck'],true),
d(14,['Кудри','Jingalak soch','Curly Cut'],'curly',90000,45,['Форма для кудрявых волос','Jingalak soch uchun shakl','Shape for natural curls']),
d(15,['Каскад','Shaggy','Shaggy Cut'],'medium',95000,50,['Многослойная свободная длина','Qavatli erkin soch','Loose layers']),
d(16,['Под ноль','Nolga','Zero Buzz Cut'],'short',45000,20,['Чисто и гладко','Toza va silliq','Clean and smooth'])]
