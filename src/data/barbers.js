import artyom from '../assets/barbers/artyom.jpg'
import jasur from '../assets/barbers/jasur.jpg'
import nikita from '../assets/barbers/nikita.jpg'
import otabek from '../assets/barbers/otabek.jpg'
import farrukh from '../assets/barbers/farrukh.jpg'
import maksim from '../assets/barbers/maksim.jpg'
import behruz from '../assets/barbers/behruz.jpg'
const photo={1:artyom,2:jasur,3:nikita,4:otabek,5:farrukh,6:maksim,7:behruz}
const b=(id,n,role,years,rate,price,spec,hours,status)=>({id,n,role,years,rate,price,spec,hours,status,img:photo[id]})
export default [
b(1,['Артём','Artyom','Artyom'],['Старший барбер','Katta barber','Senior barber'],8,4.9,120000,'Fade · Undercut','10:00–19:00','free'),
b(2,['Джасур','Jasur','Jasur'],['Топ-мастер','Top usta','Top master'],6,4.9,130000,'Pompadour · Quiff','11:00–20:00','busy'),
b(3,['Никита','Nikita','Nikita'],['Детский мастер','Bolalar ustasi','Kids barber'],5,4.8,90000,'French Crop · Textured Fringe','09:00–18:00','free'),
b(4,['Отабек','Otabek','Otabek'],['Барбер-универсал','Universal barber','All-round barber'],4,4.7,80000,'Caesar · Taper Fade','10:00–19:00','free'),
b(5,['Фаррух','Farrux','Farrukh'],['Мастер по бороде','Soqol ustasi','Beard master'],7,4.9,100000,'Royal shave · Zero','12:00–21:00','busy'),
b(6,['Максим','Maksim','Maksim'],['Стилист-барбер','Stilist barber','Barber stylist'],5,4.8,110000,'Curly · Shaggy · Top Knot','10:00–18:00','off'),
b(7,['Бехруз','Behruz','Behruz'],['Классическая школа','Klassik maktab','Classic school'],3,4.6,70000,'Side Part · Slick Back','09:00–17:00','free')]
