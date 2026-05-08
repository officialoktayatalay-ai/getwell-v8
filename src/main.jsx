import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, ArrowRight, Bot, CalendarDays, CheckCircle2, ExternalLink, HeartPulse, LockKeyhole, LogOut, Moon, RotateCcw, Send, Sparkles, Sun, Utensils, UserPlus, UserRound } from 'lucide-react';
import './styles.css';

const problems = [
  {
    id: 'posture',
    title: 'Duruş Bozukluğu',
    description: 'Masa başı çalışma, kamburluk ve boyun-omuz gerginliği için.',
    goal: 'Omurga hizasını desteklemek ve postür farkındalığını artırmak.',
    plan: [
      { focus: 'Boyun ve omuz aktivasyonu', duration: '18 dk', exercises: [['Chin Tucks', '2 set x 10 tekrar'], ['Wall Angels', '2 set x 8 tekrar'], ['Scapular Squeeze', '2 set x 12 tekrar']] },
      { focus: 'Sırt mobilitesi', duration: '20 dk', exercises: [['Cat-Cow Flow', '3 dk'], ['Thoracic Rotation', '2 set x 8 tekrar'], ['Doorway Stretch', '2 set x 30 sn']] },
      { focus: 'Core destek', duration: '22 dk', exercises: [['Dead Bug', '2 set x 10 tekrar'], ['Bird Dog', '2 set x 8 tekrar'], ['Plank', '3 set x 20 sn']] },
      { focus: 'Aktif toparlanma', duration: '16 dk', exercises: [['Boyun esnetme', '3 dk'], ['Omuz dairesi', '2 set x 12 tekrar'], ['Nefes egzersizi', '4 dk']] },
      { focus: 'Postür güçlendirme', duration: '24 dk', exercises: [['Wall Angels', '3 set x 8 tekrar'], ['Row hareketi', '3 set x 12 tekrar'], ['Chest Opener', '2 set x 30 sn']] },
      { focus: 'Kısa tam vücut mobilite', duration: '18 dk', exercises: [['Cat-Cow Flow', '3 dk'], ['Hip Hinge Drill', '2 set x 10 tekrar'], ['Short Walk Break', '8 dk']] },
      { focus: 'Hafif gün', duration: '10 dk', exercises: [['Boyun gevşetme', '3 dk'], ['Diyafram nefesi', '5 dk']] }
    ]
  },
  {
    id: 'muscle-tension',
    title: 'Kas Gerginliği',
    description: 'Boyun, bel, omuz ve bacaklarda gerginlik hissi için.',
    goal: 'Kasları gevşetmek, kan akışını artırmak ve hareket açıklığını desteklemek.',
    plan: [
      { focus: 'Genel esneme', duration: '20 dk', exercises: [['Neck Stretch', '2 set x 30 sn'], ['Hamstring Stretch', '2 set x 30 sn'], ['Child Pose', '2 dk']] },
      { focus: 'Bel ve kalça rahatlatma', duration: '22 dk', exercises: [['Knee to Chest', '2 set x 10 tekrar'], ['Figure-4 Stretch', '2 set x 30 sn'], ['Cat-Cow Flow', '3 dk']] },
      { focus: 'Omuz gevşetme', duration: '18 dk', exercises: [['Shoulder Rolls', '2 set x 12 tekrar'], ['Doorway Stretch', '2 set x 30 sn'], ['Upper Trap Stretch', '2 set x 30 sn']] },
      { focus: 'Dolaşım artırma', duration: '24 dk', exercises: [['Light Walk', '12 dk'], ['Calf Raises', '2 set x 15 tekrar'], ['Ankle Circles', '2 set x 12 tekrar']] },
      { focus: 'Mobilite akışı', duration: '20 dk', exercises: [['World Greatest Stretch', '2 set x 5 tekrar'], ['Thoracic Rotation', '2 set x 8 tekrar'], ['Hip Flexor Stretch', '2 set x 30 sn']] },
      { focus: 'Rahatlatıcı rutin', duration: '16 dk', exercises: [['Box Breathing', '4 dk'], ['Child Pose', '2 dk'], ['Full Body Stretch', '8 dk']] },
      { focus: 'Hafif gün', duration: '10 dk', exercises: [['Nefes egzersizi', '5 dk'], ['Yavaş esneme', '5 dk']] }
    ]
  },
  {
    id: 'stress',
    title: 'Stres ve Yorgunluk',
    description: 'Zihinsel yorgunluk, yoğun tempo ve düşük enerji için.',
    goal: 'Nefes, hafif hareket ve düzenli mola ile rahatlama sağlamak.',
    plan: [
      { focus: 'Nefes ve gevşeme', duration: '14 dk', exercises: [['Box Breathing', '5 dk'], ['Neck Release', '3 dk'], ['Short Walk', '6 dk']] },
      { focus: 'Hafif mobilite', duration: '18 dk', exercises: [['Cat-Cow Flow', '3 dk'], ['Shoulder Rolls', '2 set x 12 tekrar'], ['Hip Circles', '2 set x 10 tekrar']] },
      { focus: 'Enerji artırma', duration: '20 dk', exercises: [['Light Walk', '12 dk'], ['Calf Raises', '2 set x 15 tekrar'], ['Chest Opener', '2 set x 30 sn']] },
      { focus: 'Sakin gün', duration: '12 dk', exercises: [['Diyafram nefesi', '6 dk'], ['Mindful Stretch', '6 dk']] },
      { focus: 'Odak reseti', duration: '16 dk', exercises: [['Box Breathing', '4 dk'], ['Eye Rest 20-20-20', '3 tur'], ['Short Walk', '8 dk']] },
      { focus: 'Hafif güçlendirme', duration: '18 dk', exercises: [['Bodyweight Squat', '2 set x 10 tekrar'], ['Wall Push-up', '2 set x 10 tekrar'], ['Plank', '2 set x 20 sn']] },
      { focus: 'Toparlanma', duration: '10 dk', exercises: [['Nefes egzersizi', '5 dk'], ['Yavaş esneme', '5 dk']] }
    ]
  },
  {
    id: 'circulation',
    title: 'Dolaşım ve Hareketsizlik',
    description: 'Uzun süre oturma, bacaklarda ağırlık ve hareketsizlik için.',
    goal: 'Günlük kısa hareketlerle dolaşımı canlandırmak.',
    plan: [
      { focus: 'Bacak aktivasyonu', duration: '18 dk', exercises: [['Ankle Pumps', '2 set x 20 tekrar'], ['Calf Raises', '2 set x 15 tekrar'], ['Light Walk', '8 dk']] },
      { focus: 'Kalça ve bel mobilitesi', duration: '20 dk', exercises: [['Hip Circles', '2 set x 10 tekrar'], ['Knee to Chest', '2 set x 10 tekrar'], ['Cat-Cow Flow', '3 dk']] },
      { focus: 'Dolaşım yürüyüşü', duration: '24 dk', exercises: [['Brisk Walk', '15 dk'], ['Hamstring Stretch', '2 set x 30 sn'], ['Calf Stretch', '2 set x 30 sn']] },
      { focus: 'Masa başı mini rutin', duration: '14 dk', exercises: [['Seated March', '2 set x 20 tekrar'], ['Shoulder Rolls', '2 set x 12 tekrar'], ['Ankle Circles', '2 set x 12 tekrar']] },
      { focus: 'Alt vücut güçlendirme', duration: '22 dk', exercises: [['Bodyweight Squat', '3 set x 10 tekrar'], ['Glute Bridge', '2 set x 12 tekrar'], ['Calf Raises', '2 set x 15 tekrar']] },
      { focus: 'Aktif toparlanma', duration: '18 dk', exercises: [['Light Walk', '10 dk'], ['Full Leg Stretch', '6 dk']] },
      { focus: 'Hafif gün', duration: '10 dk', exercises: [['Ankle Pumps', '2 dk'], ['Diyafram nefesi', '5 dk']] }
    ]
  }
];

const weekDays = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

const problemVisuals = {
  posture: { icon: '🧍', image: 'linear-gradient(135deg, #dff7f3, #ffffff)' },
  'muscle-tension': { icon: '💪', image: 'linear-gradient(135deg, #ecfeff, #ffffff)' },
  stress: { icon: '🧘', image: 'linear-gradient(135deg, #ede9fe, #ffffff)' },
  circulation: { icon: '🚶', image: 'linear-gradient(135deg, #dcfce7, #ffffff)' },
  'neck-pain': { icon: '🙆', image: 'linear-gradient(135deg, #e0f2fe, #ffffff)' },
  'lower-back': { icon: '🪑', image: 'linear-gradient(135deg, #fef3c7, #ffffff)' },
  sleep: { icon: '🌙', image: 'linear-gradient(135deg, #dbeafe, #ffffff)' },
  focus: { icon: '🎯', image: 'linear-gradient(135deg, #fce7f3, #ffffff)' },
  'weight-loss': { icon: '⚖️', image: 'linear-gradient(135deg, #dcfce7, #ffffff)' },
  'hair-support': { icon: '🌿', image: 'linear-gradient(135deg, #f0fdf4, #ffffff)' }
};

const nutritionGuides = {
  posture: {
    good: ['Protein kaynakları: yumurta, yoğurt, tavuk, balık, baklagil', 'Magnezyum: badem, kabak çekirdeği, ıspanak', 'Kalsiyum: yoğurt, kefir, peynir'],
    watch: ['Aşırı şekerli atıştırmalıklar', 'Çok uzun aç kalma', 'Yetersiz su tüketimi'],
    note: 'Postür için beslenme tek başına çözüm değildir; kas desteği ve toparlanmaya yardımcı olur.'
  },
  'muscle-tension': {
    good: ['Magnezyum: kabak çekirdeği, badem, kakao, yeşil yapraklılar', 'Potasyum: muz, avokado, patates, yoğurt', 'Omega-3: somon, sardalya, ceviz, keten tohumu'],
    watch: ['Fazla kafein', 'Yetersiz su', 'Çok tuzlu paketli ürünler'],
    note: 'Kas gerginliğinde sıvı-elektrolit dengesi ve mineral alımı önemlidir.'
  },
  stress: {
    good: ['Magnezyumdan zengin besinler', 'B kompleks: tam tahıllar, yumurta, baklagiller', 'Omega-3 kaynakları', 'Papatya veya melisa gibi kafeinsiz bitki çayları'],
    watch: ['Akşam geç saatte kafein', 'Aşırı şeker', 'Enerji içecekleri'],
    note: 'Stres yönetiminde düzenli uyku, nefes egzersizi ve beslenme birlikte düşünülmeli.'
  },
  circulation: {
    good: ['Su tüketimi', 'C vitamini: portakal, kivi, biber', 'Omega-3: balık, ceviz, chia', 'Pancar ve yeşil yapraklı sebzeler'],
    watch: ['Uzun süre hareketsiz kalma', 'Aşırı tuz', 'Trans yağ içeren ürünler'],
    note: 'Bacakta şişlik, ani ağrı veya uyuşma varsa egzersizle geçiştirme; uzman görüşü gerekir.'
  }
};


const extraProblems = [
  {
    id: 'neck-pain',
    title: 'Boyun Ağrısı',
    description: 'Telefon, bilgisayar ve masa başı kaynaklı boyun tutulmaları için.',
    goal: 'Boyun çevresi kaslarını rahatlatmak ve duruş farkındalığını artırmak.',
    plan: [
      { focus: 'Boyun gevşetme', duration: '15 dk', exercises: [['Chin Tucks', '2 set x 10 tekrar'], ['Upper Trap Stretch', '2 set x 30 sn'], ['Shoulder Rolls', '2 set x 12 tekrar']] },
      { focus: 'Omuz destek', duration: '18 dk', exercises: [['Scapular Squeeze', '2 set x 12 tekrar'], ['Doorway Stretch', '2 set x 30 sn'], ['Wall Angels', '2 set x 8 tekrar']] },
      { focus: 'Mobilite', duration: '16 dk', exercises: [['Neck Rotation', '2 set x 8 tekrar'], ['Cat-Cow Flow', '3 dk'], ['Thoracic Rotation', '2 set x 8 tekrar']] },
      { focus: 'Rahatlatıcı gün', duration: '12 dk', exercises: [['Diyafram nefesi', '5 dk'], ['Boyun esnetme', '4 dk']] },
      { focus: 'Postür reseti', duration: '20 dk', exercises: [['Chin Tucks', '3 set x 10 tekrar'], ['Wall Angels', '2 set x 10 tekrar'], ['Chest Opener', '2 set x 30 sn']] },
      { focus: 'Hafif yürüyüş', duration: '18 dk', exercises: [['Light Walk', '10 dk'], ['Shoulder Rolls', '2 set x 12 tekrar']] },
      { focus: 'Toparlanma', duration: '10 dk', exercises: [['Nefes egzersizi', '5 dk'], ['Yavaş boyun esnetme', '5 dk']] }
    ]
  },
  {
    id: 'lower-back',
    title: 'Bel Ağrısı',
    description: 'Uzun oturma, zayıf core ve bel-kalça sertliği için.',
    goal: 'Core desteğini artırmak, kalça-bel mobilitesini iyileştirmek.',
    plan: [
      { focus: 'Bel rahatlatma', duration: '18 dk', exercises: [['Cat-Cow Flow', '3 dk'], ['Knee to Chest', '2 set x 10 tekrar'], ['Child Pose', '2 dk']] },
      { focus: 'Core aktivasyon', duration: '20 dk', exercises: [['Dead Bug', '2 set x 10 tekrar'], ['Bird Dog', '2 set x 8 tekrar'], ['Glute Bridge', '2 set x 12 tekrar']] },
      { focus: 'Kalça mobilitesi', duration: '22 dk', exercises: [['Figure-4 Stretch', '2 set x 30 sn'], ['Hip Flexor Stretch', '2 set x 30 sn'], ['Thoracic Rotation', '2 set x 8 tekrar']] },
      { focus: 'Hafif gün', duration: '12 dk', exercises: [['Diyafram nefesi', '5 dk'], ['Yavaş esneme', '6 dk']] },
      { focus: 'Güçlendirme', duration: '24 dk', exercises: [['Glute Bridge', '3 set x 12 tekrar'], ['Plank', '3 set x 20 sn'], ['Bodyweight Squat', '2 set x 10 tekrar']] },
      { focus: 'Yürüyüş ve esneme', duration: '22 dk', exercises: [['Light Walk', '12 dk'], ['Hamstring Stretch', '2 set x 30 sn']] },
      { focus: 'Toparlanma', duration: '10 dk', exercises: [['Child Pose', '3 dk'], ['Nefes egzersizi', '5 dk']] }
    ]
  },
  {
    id: 'sleep',
    title: 'Uyku Düzensizliği',
    description: 'Gece rahatlamak, uyku öncesi rutini oturtmak ve gevşemek için.',
    goal: 'Sinir sistemini sakinleştiren hafif hareket ve nefes rutini oluşturmak.',
    plan: [
      { focus: 'Uyku öncesi gevşeme', duration: '14 dk', exercises: [['Box Breathing', '5 dk'], ['Child Pose', '2 dk'], ['Neck Release', '3 dk']] },
      { focus: 'Hafif esneme', duration: '16 dk', exercises: [['Full Body Stretch', '8 dk'], ['Diyafram nefesi', '5 dk']] },
      { focus: 'Akşam yürüyüşü', duration: '20 dk', exercises: [['Light Walk', '12 dk'], ['Calf Stretch', '2 set x 30 sn']] },
      { focus: 'Sakin gün', duration: '10 dk', exercises: [['Mindful Stretch', '5 dk'], ['Nefes egzersizi', '5 dk']] },
      { focus: 'Mobilite', duration: '18 dk', exercises: [['Cat-Cow Flow', '3 dk'], ['Hip Circles', '2 set x 10 tekrar'], ['Chest Opener', '2 set x 30 sn']] },
      { focus: 'Toparlanma', duration: '12 dk', exercises: [['Box Breathing', '5 dk'], ['Yavaş esneme', '6 dk']] },
      { focus: 'Hafif gün', duration: '8 dk', exercises: [['Diyafram nefesi', '5 dk'], ['Boyun gevşetme', '3 dk']] }
    ]
  },
  {
    id: 'focus',
    title: 'Odaklanma Problemi',
    description: 'Ders/iş sırasında dağınıklık, mola düzeni ve zihinsel yorgunluk için.',
    goal: 'Kısa hareket molalarıyla dikkati ve enerjiyi desteklemek.',
    plan: [
      { focus: 'Odak reseti', duration: '12 dk', exercises: [['Box Breathing', '4 dk'], ['Eye Rest 20-20-20', '3 tur'], ['Short Walk', '5 dk']] },
      { focus: 'Kan akışı', duration: '16 dk', exercises: [['Light Walk', '8 dk'], ['Shoulder Rolls', '2 set x 12 tekrar'], ['Calf Raises', '2 set x 15 tekrar']] },
      { focus: 'Mobilite molası', duration: '14 dk', exercises: [['Cat-Cow Flow', '3 dk'], ['Chest Opener', '2 set x 30 sn'], ['Hip Circles', '2 set x 10 tekrar']] },
      { focus: 'Nefes', duration: '10 dk', exercises: [['Diyafram nefesi', '6 dk'], ['Neck Release', '3 dk']] },
      { focus: 'Enerji', duration: '18 dk', exercises: [['Bodyweight Squat', '2 set x 10 tekrar'], ['Wall Push-up', '2 set x 10 tekrar'], ['Short Walk', '6 dk']] },
      { focus: 'Aktif toparlanma', duration: '14 dk', exercises: [['Light Walk', '8 dk'], ['Full Body Stretch', '5 dk']] },
      { focus: 'Hafif gün', duration: '8 dk', exercises: [['Box Breathing', '4 dk'], ['Yavaş esneme', '4 dk']] }
    ]
  },
  {
    id: 'weight-loss',
    title: 'Kilo Kontrolü',
    description: 'Günlük hareketi artırmak ve sürdürülebilir kalori dengesi kurmak için.',
    goal: 'Düzenli yürüyüş, temel kuvvet ve alışkanlık takibi oluşturmak.',
    plan: [
      { focus: 'Yürüyüş', duration: '25 dk', exercises: [['Brisk Walk', '18 dk'], ['Calf Stretch', '2 set x 30 sn']] },
      { focus: 'Temel kuvvet', duration: '22 dk', exercises: [['Bodyweight Squat', '3 set x 10 tekrar'], ['Wall Push-up', '3 set x 10 tekrar'], ['Plank', '3 set x 20 sn']] },
      { focus: 'Mobilite', duration: '18 dk', exercises: [['Cat-Cow Flow', '3 dk'], ['Hip Flexor Stretch', '2 set x 30 sn'], ['Full Body Stretch', '8 dk']] },
      { focus: 'Aktif gün', duration: '28 dk', exercises: [['Light Walk', '20 dk'], ['Shoulder Rolls', '2 set x 12 tekrar']] },
      { focus: 'Alt vücut', duration: '24 dk', exercises: [['Glute Bridge', '3 set x 12 tekrar'], ['Bodyweight Squat', '3 set x 10 tekrar'], ['Calf Raises', '2 set x 15 tekrar']] },
      { focus: 'Uzun yürüyüş', duration: '32 dk', exercises: [['Brisk Walk', '25 dk'], ['Full Leg Stretch', '6 dk']] },
      { focus: 'Toparlanma', duration: '12 dk', exercises: [['Nefes egzersizi', '5 dk'], ['Yavaş esneme', '6 dk']] }
    ]
  },
  {
    id: 'hair-support',
    title: 'Saç Sağlığı Desteği',
    description: 'Kelleşme doğrudan egzersizle çözülmez; stres, uyku ve dolaşım desteği için rutin.',
    goal: 'Stres azaltma, uyku düzeni ve saç derisi dolaşımını destekleyen alışkanlıklar kurmak.',
    plan: [
      { focus: 'Stres azaltma', duration: '12 dk', exercises: [['Box Breathing', '5 dk'], ['Neck Release', '3 dk'], ['Scalp Massage', '4 dk']] },
      { focus: 'Dolaşım', duration: '18 dk', exercises: [['Light Walk', '12 dk'], ['Shoulder Rolls', '2 set x 12 tekrar']] },
      { focus: 'Uyku rutini', duration: '12 dk', exercises: [['Diyafram nefesi', '6 dk'], ['Yavaş esneme', '5 dk']] },
      { focus: 'Hafif mobilite', duration: '16 dk', exercises: [['Cat-Cow Flow', '3 dk'], ['Chest Opener', '2 set x 30 sn'], ['Scalp Massage', '4 dk']] },
      { focus: 'Enerji', duration: '18 dk', exercises: [['Light Walk', '10 dk'], ['Bodyweight Squat', '2 set x 10 tekrar']] },
      { focus: 'Toparlanma', duration: '12 dk', exercises: [['Box Breathing', '5 dk'], ['Scalp Massage', '5 dk']] },
      { focus: 'Hafif gün', duration: '8 dk', exercises: [['Nefes egzersizi', '5 dk'], ['Boyun gevşetme', '3 dk']] }
    ]
  }
];

problems.push(...extraProblems);

Object.assign(nutritionGuides, {
  'neck-pain': {
    good: ['Anti-inflamatuvar besinler: zeytinyağı, balık, ceviz', 'Magnezyum: badem, ıspanak', 'Yeterli protein ve su'],
    watch: ['Fazla kafein', 'Yetersiz su', 'Sürekli paketli atıştırmalık'],
    note: 'Boyun ağrısında ekran yüksekliği, yastık ve çalışma pozisyonu da önemli.'
  },
  'lower-back': {
    good: ['Protein: yumurta, tavuk, balık, baklagil', 'D vitamini ve kalsiyum kaynakları', 'Omega-3 ve zeytinyağı'],
    watch: ['Kilo artışını hızlandıran abur cubur', 'Yetersiz su', 'Aşırı işlenmiş gıdalar'],
    note: 'Bel ağrısında uyuşma, bacağa vuran ağrı veya güç kaybı varsa doktora danışılmalı.'
  },
  sleep: {
    good: ['Triptofan: yoğurt, hindi, yumurta', 'Magnezyum: kabak çekirdeği, badem', 'Akşam hafif öğün', 'Kafeinsiz bitki çayları'],
    watch: ['Akşam kahve/enerji içeceği', 'Geç saatte ağır yemek', 'Aşırı şeker'],
    note: 'Uyku düzeni için beslenme kadar ekran süresi ve uyku saati rutini de etkili.'
  },
  focus: {
    good: ['Omega-3: balık, ceviz', 'Kompleks karbonhidrat: yulaf, tam tahıl', 'Proteinli kahvaltı', 'Su tüketimi'],
    watch: ['Aç karnına uzun süre çalışmak', 'Şekerli içecekler', 'Çok fazla kafein'],
    note: 'Odak için kan şekeri dalgalanmalarını azaltan dengeli öğünler yardımcı olur.'
  },
  'weight-loss': {
    good: ['Protein ağırlıklı tabak', 'Lif: sebze, baklagil, yulaf', 'Sağlıklı yağlar: zeytinyağı, avokado, ceviz', 'Bol su'],
    watch: ['Şekerli içecekler', 'Sık paketli atıştırma', 'Porsiyon kontrolsüz kuruyemiş/yağ'],
    note: 'Kilo kontrolünde egzersiz destekleyicidir; ana konu sürdürülebilir kalori dengesi.'
  },
  'hair-support': {
    good: ['Protein: yumurta, balık, yoğurt, baklagil', 'Demir: kırmızı et, baklagil, ıspanak', 'Çinko: kabak çekirdeği, deniz ürünleri', 'Omega-3 ve D vitamini kaynakları'],
    watch: ['Çok düşük kalorili diyetler', 'Yetersiz protein', 'Kontrolsüz takviye kullanımı'],
    note: 'Saç dökülmesi genetik, hormonal veya eksiklik kaynaklı olabilir; belirgin dökülmede dermatoloji görüşü en doğru adımdır.'
  }
});
function youtubeSearchUrl(name) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${name} egzersizi nasıl yapılır`)}`;
}

function getNutrition(problemId) {
  return nutritionGuides[problemId] || nutritionGuides.posture;
}

function normalizeText(value) {
  return value.toLocaleLowerCase('tr-TR').trim();
}

const motivationReplies = [
  'Kanka bugün mükemmel olmak zorunda değilsin; sadece başlaman yeterli. İlk hareketi yap, devamı daha kolay gelecek.',
  'Zinciri koparmıyoruz kanka. 10 dakika bile yapsan bedenine “ben buradayım” demiş oluyorsun.',
  'Bugünün hedefi büyük değişim değil, küçük disiplin. Küçük adımlar haftanın sonunda ciddi fark yaratır.',
  'Kanka motivasyon beklenmez, hareketle gelir. Ayakkabını giy, ilk seti bitir, sonra zaten ritme girersin.',
  'Bugün düşük enerjin varsa planı hafiflet ama tamamen bırakma. Bir hareket bile sıfırdan daha değerlidir.',
  'Kendine kanıt arıyorsan cevap basit: bugünün planını tamamla. En güçlü motivasyon tamamlandı işaretidir.',
  'Kanka bedenin yatırım hesabı gibi; her küçük tekrar oraya eklenen artı puan.',
  'Canın istemiyorsa 5 dakika kuralını uygula. Sadece 5 dakika başla, çoğu zaman devamı gelir.',
  'Bugün yaptığın küçük rutin, yarınki daha rahat bedenin temelidir.',
  'Kanka hedef görünüş değil sadece; daha rahat hareket etmek, daha iyi uyumak ve daha enerjik hissetmek.'
];

function pickMotivation(seedText = '') {
  const index = Math.floor(Math.random() * motivationReplies.length);
  return motivationReplies[index];
}

function makeAgentReply(message, problemId) {
  const text = normalizeText(message);
  const selectedProblem = problems.find(problem => problem.id === problemId) || problems[0];
  const plan = buildPlan(problemId);
  const today = plan[getTodayIndex()] || plan[0];
  const guide = getNutrition(problemId);

  if (!text) {
    return 'Kanka bana nasıl hissettiğini veya ne yapmak istediğini yaz; ben seçtiğin probleme göre kısa bir öneri çıkarayım.';
  }

  if (/(ağrı|agri|şiddetli|siddetli|uyuş|uyus|baş dön|bas don|nefes|göğüs|gogus|bayıl|bayil)/.test(text)) {
    return `Bu anlattığın durum önemli olabilir kanka. ${selectedProblem.title} için hafif hareket iyi gelebilir ama şiddetli ağrı, uyuşma, göğüs sıkışması veya nefes problemi varsa egzersizi durdurup bir uzmana danışman daha doğru olur.`;
  }

  if (/(bugün|bugun|şimdi|simdi|ne yap|plan|program)/.test(text)) {
    const list = today.exercises.map(([name, dose]) => `${name} (${dose})`).join(', ');
    return `Bugün ${today.focus} günü kanka. Yaklaşık ${today.duration} ayır: ${list}. Bitirince paneldeki “Bugünü tamamladım” butonuna basmayı unutma.`;
  }

  if (/(besin|beslen|vitamin|mineral|yemek|ne yem|protein|magnezyum|omega)/.test(text)) {
    return `${selectedProblem.title} için destekleyici öneri: ${guide.good[0]}. Dikkat etmen gereken nokta: ${guide.watch[0]}. ${guide.note}`;
  }

  if (/(motivasyon|motive|üşen|usen|zor|devam|bırak|birak|canım istemiyor|canim istemiyor|disiplin)/.test(text)) {
    return `${pickMotivation(text)} Bugün başlangıç hareketin: ${today.exercises[0][0]} (${today.exercises[0][1]}).`;
  }

  if (/(video|youtube|nasıl yapılır|nasil yapilir|izle)/.test(text)) {
    return `Her egzersizin yanında “İzle” butonu var kanka. Özellikle ${today.exercises[0][0]} için butona basıp YouTube arama sonucundan formu görebilirsin.`;
  }

  if (/(sorun|problem|değiştir|degistir|yanlış|yanlis)/.test(text)) {
    return `Seçili problemin şu an “${selectedProblem.title}”. Değiştirmek istersen üstteki “Sorunu değiştir” butonuyla yeni hedef seçebilirsin.`;
  }

  return `${selectedProblem.title} hedefin için en iyi yaklaşım: kısa egzersiz + düzenli takip + destekleyici beslenme. Bugün ${today.duration} süren ${today.focus} planını yap, sonra haftalık ilerlemene bak. İstersen “bugün ne yapmalıyım?” diye de sorabilirsin.`;
}

function getUsers() {
  return JSON.parse(localStorage.getItem('getwell:users') || '[]');
}

function saveUsers(users) {
  localStorage.setItem('getwell:users', JSON.stringify(users));
}

function getUserProblem(username) {
  return localStorage.getItem(`getwell:problem:${username}`) || '';
}

function buildPlan(problemId) {
  const selected = problems.find(problem => problem.id === problemId) || problems[0];
  return selected.plan.map((day, index) => ({
    id: `${selected.id}-${index}`,
    day: weekDays[index],
    ...day
  }));
}

function getDisplayName(user) {
  if (!user) return 'Kullanıcı';
  const fullName = [user.name, user.surname].filter(Boolean).join(' ').trim();
  return fullName || user.username || 'Kullanıcı';
}

function App() {
  const [currentUser, setCurrentUser] = useState(() => JSON.parse(localStorage.getItem('getwell:session') || 'null'));
  const [theme, setTheme] = useState(() => localStorage.getItem('getwell:theme') || 'light');

  useEffect(() => {
    document.body.classList.toggle('darkTheme', theme === 'dark');
    localStorage.setItem('getwell:theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  if (!currentUser) {
    return <AuthPage onLogin={setCurrentUser} theme={theme} onToggleTheme={toggleTheme} />;
  }

  return <MemberArea currentUser={currentUser} theme={theme} onToggleTheme={toggleTheme} onLogout={() => {
    localStorage.removeItem('getwell:session');
    setCurrentUser(null);
  }} />;
}

function AuthPage({ onLogin, theme, onToggleTheme }) {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [message, setMessage] = useState('');

  const switchMode = nextMode => {
    setMode(nextMode);
    setMessage('');
  };

  const submit = event => {
    event.preventDefault();
    const cleanUsername = username.trim();

    if (!cleanUsername || !password) {
      setMessage('Kullanıcı adı ve şifre gir.');
      return;
    }

    if (mode === 'register' && (!name.trim() || !surname.trim() || !age || !gender)) {
      setMessage('İsim, soyisim, yaş ve cinsiyet alanlarını doldur.');
      return;
    }

    const users = getUsers();

    if (mode === 'register') {
      if (users.some(user => user.username.toLowerCase() === cleanUsername.toLowerCase())) {
        setMessage('Bu kullanıcı adı zaten kayıtlı.');
        return;
      }

      const newUser = {
        username: cleanUsername,
        password,
        name: name.trim(),
        surname: surname.trim(),
        age,
        gender,
        createdAt: new Date().toISOString()
      };
      saveUsers([...users, newUser]);
      const sessionUser = { username: cleanUsername, name: newUser.name, surname: newUser.surname, age, gender };
      localStorage.setItem('getwell:session', JSON.stringify(sessionUser));
      onLogin(sessionUser);
      return;
    }

    const foundUser = users.find(user => user.username === cleanUsername && user.password === password);
    if (!foundUser) {
      setMessage('Kullanıcı adı veya şifre hatalı.');
      return;
    }

    const sessionUser = {
      username: foundUser.username,
      name: foundUser.name || '',
      surname: foundUser.surname || '',
      age: foundUser.age || '',
      gender: foundUser.gender || ''
    };
    localStorage.setItem('getwell:session', JSON.stringify(sessionUser));
    onLogin(sessionUser);
  };

  return (
    <main className="landingMain">
      <nav className="landingNav">
        <a className="brand" href="#top" aria-label="GetWell ana sayfa">
          <span><HeartPulse size={22} /></span>
          <strong>GetWell</strong>
        </a>
        <div className="navLinks">
          <a href="#features">Özellikler</a>
          <a href="#how">Nasıl çalışır?</a>
          <a href="#start">Başla</a>
        </div>
        <div className="navActions">
          <button className="button ghost" type="button" onClick={() => switchMode('login')}>Giriş yap</button>
          <button className="button primary" type="button" onClick={() => switchMode('register')}>Üye ol</button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </nav>

      <section id="top" className="landingHero">
        <div className="heroCopy">
          <div className="eyebrow"><HeartPulse size={18} /> Sağlıklı yaşam, düzenli egzersizle başlar.</div>
          <h1>Kişisel egzersiz takibine giriş yap.</h1>
          <p>Üyelik oluştur, sorununu seç ve sana özel haftalık egzersiz takvimini takip ederek daha iyi hisset.</p>
          <div className="heroActions">
            <button className="button primary large" type="button" onClick={() => switchMode('login')}>Giriş yap <ArrowRight size={19} /></button>
            <button className="button secondary large" type="button" onClick={() => switchMode('register')}>Yeni kayıt ol <UserPlus size={19} /></button>
          </div>
        </div>

        <div className="heroVisual" aria-hidden="true">
          <div className="visualBlob photoBlob">
            <div className="personCircle">
              <Activity size={78} />
            </div>
            <div className="photoStack">
              <span className="miniPhoto yoga">Yoga</span>
              <span className="miniPhoto walk">Yürüyüş</span>
            </div>
          </div>
          <div className="floatingCard">
            <CalendarDays size={30} />
            <strong>Kişisel Takvim</strong>
            <span>Sana özel haftalık egzersiz planını takip et.</span>
            <CheckCircle2 className="floatingCheck" size={32} />
          </div>
        </div>
      </section>

      <section id="start" className="loginPanel">
        <div className="loginInfo">
          <div className="loginIcon"><LockKeyhole size={30} /></div>
          <div>
            <h2>{mode === 'login' ? 'Hesabına giriş yap' : 'Yeni hesap oluştur'}</h2>
            <p>{mode === 'login' ? 'Devam etmek için bilgilerini gir.' : 'Kişisel egzersiz takvimini başlatmak için ücretsiz kayıt ol.'}</p>
          </div>
        </div>

        <form className="authCard modernAuth" onSubmit={submit}>
          <div className="authTabs pillTabs">
            <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => switchMode('login')}>Giriş</button>
            <button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => switchMode('register')}>Yeni kayıt</button>
          </div>

          {mode === 'register' && (
            <>
              <label className="field">
                <span><UserRound size={17} /> İsim</span>
                <input value={name} onChange={event => setName(event.target.value)} placeholder="İsmin" autoComplete="given-name" />
              </label>

              <label className="field">
                <span><UserRound size={17} /> Soyisim</span>
                <input value={surname} onChange={event => setSurname(event.target.value)} placeholder="Soyismin" autoComplete="family-name" />
              </label>

              <label className="field">
                <span><Activity size={17} /> Yaş</span>
                <input value={age} onChange={event => setAge(event.target.value)} placeholder="Yaş" type="number" min="10" max="100" />
              </label>

              <label className="field">
                <span><HeartPulse size={17} /> Cinsiyet</span>
                <select value={gender} onChange={event => setGender(event.target.value)}>
                  <option value="">Seç</option>
                  <option value="Kadın">Kadın</option>
                  <option value="Erkek">Erkek</option>
                  <option value="Belirtmek istemiyorum">Belirtmek istemiyorum</option>
                </select>
              </label>
            </>
          )}

          <label className="field">
            <span><UserRound size={17} /> Kullanıcı adı</span>
            <input value={username} onChange={event => setUsername(event.target.value)} placeholder="Kullanıcı adını gir" autoComplete="username" />
          </label>

          <label className="field">
            <span><LockKeyhole size={17} /> Şifre</span>
            <input value={password} onChange={event => setPassword(event.target.value)} placeholder="Şifreni gir" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
          </label>

          {message && <p className="formMessage">{message}</p>}

          <button className="button primary full authSubmit" type="submit">
            {mode === 'login' ? <LockKeyhole size={17} /> : <UserPlus size={17} />}
            {mode === 'login' ? 'Giriş yap' : 'Hesap oluştur'}
            <ArrowRight size={18} />
          </button>

          <p className="authSwitch">
            {mode === 'login' ? 'Hesabın yok mu?' : 'Zaten hesabın var mı?'}{' '}
            <button type="button" onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}>
              {mode === 'login' ? 'Yeni kayıt ol' : 'Giriş yap'}
            </button>
          </p>
        </form>
      </section>

      <section id="features" className="marketingSection">
        <div className="centerTitle">
          <span>Neden GetWell?</span>
          <h2>Sana özel. Sana uygun.</h2>
        </div>
        <div className="featureGrid">
          <InfoCard icon={<HeartPulse />} label="Kişiselleştirilmiş Program" value="Seçtiğin soruna göre sana özel plan oluşturur." />
          <InfoCard icon={<CalendarDays />} label="Haftalık Takip" value="7 günlük takvimle her gün yapman gerekenleri gösterir." />
          <InfoCard icon={<Activity />} label="İlerlemeni Gör" value="Tamamladığın günleri takip ederek gelişimini izlersin." />
          <InfoCard icon={<LockKeyhole />} label="Üye Bazlı Kayıt" value="Her kullanıcının planı ve ilerlemesi ayrı saklanır." />
        </div>
      </section>

      <section id="how" className="ctaBand">
        <div>
          <span className="eyebrow"><CheckCircle2 size={17} /> 3 adımda başla</span>
          <h2>Daha iyi bir sen için bugün başla.</h2>
          <p>Üye ol, sorununu seç, sana özel haftalık egzersiz takvimini takip et.</p>
        </div>
        <button className="button primary large" type="button" onClick={() => switchMode('register')}>Ücretsiz üye ol <UserPlus size={19} /></button>
      </section>

      <footer className="landingFooter">© 2026 GetWell. Sağlıklı alışkanlık takip uygulaması.</footer>
    </main>
  );
}

function getTodayIndex() {
  const jsDay = new Date().getDay();
  return jsDay === 0 ? 6 : jsDay - 1;
}

function getDailyTip(problemId) {
  const guide = getNutrition(problemId);
  const pool = [...guide.good, ...guide.watch, guide.note].filter(Boolean);
  return pool[getTodayIndex() % pool.length] || guide.note;
}

function MemberArea({ currentUser, onLogout, theme, onToggleTheme }) {
  const [problemId, setProblemId] = useState(() => getUserProblem(currentUser.username));
  const [page, setPage] = useState('dashboard');

  const chooseProblem = id => {
    localStorage.setItem(`getwell:problem:${currentUser.username}`, id);
    setProblemId(id);
    setPage('dashboard');
  };

  if (!problemId) {
    return <ProblemSelection currentUser={currentUser} onChoose={chooseProblem} onLogout={onLogout} theme={theme} onToggleTheme={onToggleTheme} />;
  }

  const sharedProps = {
    currentUser,
    problemId,
    onChangeProblem: () => setProblemId(''),
    onLogout,
    theme,
    onToggleTheme,
    goDashboard: () => setPage('dashboard'),
    goCalendar: () => setPage('calendar')
  };

  if (page === 'calendar') {
    return <CalendarPage {...sharedProps} />;
  }

  return <Dashboard {...sharedProps} />;
}

function ProblemSelection({ currentUser, onChoose, onLogout, theme, onToggleTheme }) {
  return (
    <main>
      <section className="topbar">
        <div>
          <span className="eyebrow"><UserRound size={16} /> Üye</span>
          <strong>{getDisplayName(currentUser)}</strong>
        </div>
        <div className="topbarActions"><ThemeToggle theme={theme} onToggle={onToggleTheme} /><button className="button danger" onClick={onLogout}><LogOut size={16} /> Çıkış yap</button></div>
      </section>

      <section className="hero compactHero">
        <div>
          <div className="eyebrow"><HeartPulse size={18} /> Sorun seçimi</div>
          <h1>Önce hangi konuda destek istediğini seç.</h1>
          <p>Seçimin kaydedilecek ve haftalık egzersiz takvimin o soruna göre hazırlanacak.</p>
        </div>
      </section>

      <section className="problemGrid">
        {problems.map(problem => (
          <button key={problem.id} className="problemCard" onClick={() => onChoose(problem.id)}>
            <div className="problemVisual" style={{ background: problemVisuals[problem.id]?.image }}>
              <span>{problemVisuals[problem.id]?.icon || '✨'}</span>
            </div>
            <span>{problem.title}</span>
            <p>{problem.description}</p>
            <small>{problem.goal}</small>
            <b>Takvime geç <ArrowRight size={16} /></b>
          </button>
        ))}
      </section>
    </main>
  );
}

function Dashboard({ currentUser, problemId, onChangeProblem, onLogout, goCalendar, theme, onToggleTheme }) {
  const selectedProblem = problems.find(problem => problem.id === problemId) || problems[0];
  const storageKey = `getwell:completed:${currentUser.username}:${problemId}`;
  const [completed, setCompleted] = useState(() => JSON.parse(localStorage.getItem(storageKey) || '{}'));
  const plan = useMemo(() => buildPlan(problemId), [problemId]);
  const todayIndex = getTodayIndex();
  const today = plan[todayIndex] || plan[0];
  const doneCount = plan.filter(day => completed[day.id]).length;
  const progress = Math.round((doneCount / plan.length) * 100);
  const todayDone = Boolean(completed[today.id]);
  const dailyTip = getDailyTip(problemId);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(completed));
  }, [completed, storageKey]);

  const completeToday = () => setCompleted(prev => ({ ...prev, [today.id]: !prev[today.id] }));

  return (
    <main>
      <section className="topbar premiumTopbar">
        <div>
          <span className="eyebrow"><UserRound size={16} /> Üye paneli</span>
          <strong>{getDisplayName(currentUser)}</strong>
        </div>
        <div className="topbarActions">
          <button className="button secondary" onClick={onChangeProblem}>Sorunu değiştir</button>
          <button className="button primary" onClick={goCalendar}><CalendarDays size={16} /> Takvimi aç</button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button className="button danger" onClick={onLogout}><LogOut size={16} /> Çıkış yap</button>
        </div>
      </section>

      <section className="dashboardHero">
        <div className="welcomeCard">
          <span className="eyebrow"><HeartPulse size={18} /> Hoş geldin</span>
          <h1>Hoş geldin, {getDisplayName(currentUser)}.</h1>
          <p>Bugünkü planın hazır. Küçük ama düzenli adımlarla haftalık ilerlemeni büyüt.</p>
          <div className="heroActions">
            <button className={`button ${todayDone ? 'secondary' : 'primary'} large`} onClick={completeToday}>
              <CheckCircle2 size={19} /> {todayDone ? 'Bugünü geri al' : 'Bugünü tamamladım'}
            </button>
            <button className="button secondary large" onClick={goCalendar}><CalendarDays size={19} /> Haftalık takvim</button>
          </div>
        </div>

        <aside className="progressCard">
          <span>Haftalık ilerleme</span>
          <strong>{progress}%</strong>
          <p>{doneCount} / {plan.length} gün tamamlandı.</p>
          <div className="progressTrack"><span style={{ width: `${progress}%` }} /></div>
        </aside>
      </section>

      <section className="todayGrid">
        <article className={`todayPlan ${todayDone ? 'done' : ''}`}>
          <div className="sectionTitle compactTitle">
            <div>
              <span className="eyebrow"><Activity size={16} /> Bugünkü egzersiz planı</span>
              <h2>{today.day} · {today.focus}</h2>
              <p>{selectedProblem.title} için bugün yaklaşık {today.duration} ayırman yeterli.</p>
            </div>
          </div>
          <ul className="todayExercises">
            {today.exercises.map(([name, dose]) => (
              <li key={name}>
                <div className="exerciseInfo">
                  <ExerciseIllustration name={name} />
                  <div>
                    <b>{name}</b>
                    <span>{dose}</span>
                  </div>
                </div>
                <a className="videoLink" href={youtubeSearchUrl(name)} target="_blank" rel="noreferrer">
                  İzle <ExternalLink size={13} />
                </a>
              </li>
            ))}
          </ul>
        </article>

        <article className="dailyTipCard">
          <span className="eyebrow"><Utensils size={16} /> Günün faydalı bilgisi</span>
          <h2>Bugün buna dikkat et</h2>
          <p>{dailyTip}</p>
          <small>Not: Bu öneriler destekleyicidir, tıbbi tedavi yerine geçmez.</small>
        </article>
      </section>

      <AIAgent problemId={problemId} />
    </main>
  );
}


function getExerciseType(name = '') {
  const text = normalizeText(name);
  if (/(nefes|breathing|diyafram|box)/.test(text)) return 'breath';
  if (/(walk|yürüyüş|yuruyus)/.test(text)) return 'walk';
  if (/(plank|dead bug|bird dog|core)/.test(text)) return 'core';
  if (/(squat|glute|calf|ankle|leg|bacak|hip)/.test(text)) return 'leg';
  if (/(neck|boyun|chin|trap)/.test(text)) return 'neck';
  if (/(wall|shoulder|omuz|chest|doorway|row|scapular)/.test(text)) return 'upper';
  if (/(stretch|esnet|child|cat-cow|mobility|rotation)/.test(text)) return 'stretch';
  return 'move';
}

function ExerciseIllustration({ name }) {
  const type = getExerciseType(name);
  return (
    <span className={`exerciseArt ${type}`} aria-hidden="true">
      <i className="head" />
      <i className="body" />
      <i className="arm left" />
      <i className="arm right" />
      <i className="leg left" />
      <i className="leg right" />
      <i className="accent" />
    </span>
  );
}

function ThemeToggle({ theme, onToggle }) {
  return (
    <button className="button themeToggle" type="button" onClick={onToggle} aria-label="Tema değiştir">
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      {theme === 'dark' ? 'Açık tema' : 'Koyu tema'}
    </button>
  );
}


function AIAgent({ problemId }) {
  const selectedProblem = problems.find(problem => problem.id === problemId) || problems[0];
  const [messages, setMessages] = useState(() => [
    {
      role: 'bot',
      text: `Selam kanka, ben GetWell AI Asistan. Seçili hedefin “${selectedProblem.title}”. Bana “bugün ne yapmalıyım?”, “beslenme önerisi ver” veya “motivasyon ver” yazabilirsin.`
    }
  ]);
  const [input, setInput] = useState('');

  useEffect(() => {
    setMessages([
      {
        role: 'bot',
        text: `Hedefin “${selectedProblem.title}” olarak güncellendi kanka. Plan, beslenme ve günlük rutin hakkında soru sorabilirsin.`
      }
    ]);
  }, [selectedProblem.id, selectedProblem.title]);

  const sendMessage = event => {
    event.preventDefault();
    const cleanInput = input.trim();
    if (!cleanInput) return;

    const reply = makeAgentReply(cleanInput, problemId);
    setMessages(prev => [...prev, { role: 'user', text: cleanInput }, { role: 'bot', text: reply }]);
    setInput('');
  };

  const quickPrompts = ['Bugün ne yapmalıyım?', 'Beslenme önerisi ver', 'Motivasyon ver', 'Canım istemiyor', 'Video öner'];

  return (
    <article className="aiAgentCard">
      <div className="aiAgentHeader">
        <div className="aiAvatar"><Bot size={22} /></div>
        <div>
          <span className="eyebrow"><Sparkles size={15} /> Hazır cevap AI</span>
          <h2>GetWell AI Asistan</h2>
        </div>
      </div>

      <div className="aiMessages" aria-live="polite">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={`aiBubble ${message.role}`}>
            {message.text}
          </div>
        ))}
      </div>

      <div className="quickPrompts">
        {quickPrompts.map(prompt => (
          <button key={prompt} type="button" onClick={() => setInput(prompt)}>{prompt}</button>
        ))}
      </div>

      <form className="aiInputRow" onSubmit={sendMessage}>
        <input value={input} onChange={event => setInput(event.target.value)} placeholder="Asistana soru yaz..." />
        <button className="button primary" type="submit"><Send size={17} /> Gönder</button>
      </form>
    </article>
  );
}

function CalendarPage({ currentUser, problemId, onChangeProblem, onLogout, goDashboard, theme, onToggleTheme }) {
  const selectedProblem = problems.find(problem => problem.id === problemId) || problems[0];
  const storageKey = `getwell:completed:${currentUser.username}:${problemId}`;
  const [completed, setCompleted] = useState(() => JSON.parse(localStorage.getItem(storageKey) || '{}'));
  const plan = useMemo(() => buildPlan(problemId), [problemId]);
  const doneCount = plan.filter(day => completed[day.id]).length;
  const progress = Math.round((doneCount / plan.length) * 100);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(completed));
  }, [completed, storageKey]);

  const toggleDay = id => setCompleted(prev => ({ ...prev, [id]: !prev[id] }));
  const reset = () => setCompleted({});

  return (
    <main>
      <section className="topbar premiumTopbar">
        <div>
          <span className="eyebrow"><CalendarDays size={16} /> Haftalık takvim</span>
          <strong>{selectedProblem.title}</strong>
        </div>
        <div className="topbarActions">
          <button className="button secondary" onClick={goDashboard}>Ana panele dön</button>
          <button className="button secondary" onClick={onChangeProblem}>Sorunu değiştir</button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button className="button danger" onClick={onLogout}><LogOut size={16} /> Çıkış yap</button>
        </div>
      </section>

      <section className="calendarHeader panel">
        <div className="sectionTitle">
          <div>
            <span className="eyebrow"><HeartPulse size={16} /> GetWell haftalık plan</span>
            <h1>{selectedProblem.title} için 7 günlük egzersiz takvimi</h1>
            <p>{selectedProblem.goal}</p>
          </div>
          <button className="button secondary" onClick={reset}><RotateCcw size={16} /> İlerlemeyi sıfırla</button>
        </div>
        <div className="progressTrack"><span style={{ width: `${progress}%` }} /></div>
      </section>

      <section className="calendar calendarPageGrid">
        {plan.map(day => (
          <article key={day.id} className={`day ${completed[day.id] ? 'done' : ''}`}>
            <div className="dayHeader">
              <div>
                <strong>{day.day}</strong>
                <span>{day.duration}</span>
              </div>
              <label className="check">
                <input type="checkbox" checked={Boolean(completed[day.id])} onChange={() => toggleDay(day.id)} />
                <CheckCircle2 size={22} />
              </label>
            </div>
            <p>{day.focus}</p>
            <ul>
              {day.exercises.map(([name, dose]) => (
                <li key={name}>
                  <div className="exerciseInfo">
                    <ExerciseIllustration name={name} />
                    <div>
                      <b>{name}</b>
                      <span>{dose}</span>
                    </div>
                  </div>
                  <a className="videoLink" href={youtubeSearchUrl(name)} target="_blank" rel="noreferrer">
                    YouTube <ExternalLink size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <NutritionPanel problemId={problemId} problemTitle={selectedProblem.title} />
    </main>
  );
}

function NutritionPanel({ problemId, problemTitle }) {
  const guide = getNutrition(problemId);
  return (
    <section className="nutritionPanel">
      <div className="sectionTitle">
        <div>
          <span className="eyebrow"><Utensils size={16} /> Beslenme desteği</span>
          <h2>{problemTitle} için besin önerileri</h2>
          <p>Bu alan tıbbi tedavi yerine geçmez; seçilen probleme göre destekleyici günlük beslenme fikirleri sunar.</p>
        </div>
      </div>

      <div className="nutritionGrid">
        <article className="nutritionCard positive">
          <h3>İyi gelebilecekler</h3>
          <ul>{guide.good.map(item => <li key={item}>{item}</li>)}</ul>
        </article>
        <article className="nutritionCard caution">
          <h3>Dikkat edilecekler</h3>
          <ul>{guide.watch.map(item => <li key={item}>{item}</li>)}</ul>
        </article>
        <article className="nutritionCard note">
          <h3>Vitamin/mineral/yağ notu</h3>
          <p>{guide.note}</p>
        </article>
      </div>
    </section>
  );
}

function InfoCard({ icon, label, value }) {
  return <article className="infoCard"><div>{icon}</div><span>{label}</span><strong>{value}</strong></article>;
}

createRoot(document.getElementById('root')).render(<App />);
