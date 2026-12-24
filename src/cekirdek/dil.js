// Filmin dili: 'tr' (varsayılan), 'en' ya da 'zh'. TEB_DIL ortam değişkeninden gelir; tarayıcı paketinde derleme anında sabitlenir (kontrol/tarayici.mjs).
// Türkçe yol olduğu gibi durur. İngilizce metinler ingilizce.js, Çince metinler cince.js içindedir.
export const DIL = process.env.TEB_DIL === 'en' ? 'en' : process.env.TEB_DIL === 'zh' ? 'zh' : 'tr';
/** Dile göre seçer: dilde(türkçesi, ingilizcesi[, çincesi]) */
export const dilde = (tr, en, zh) => DIL === 'zh' ? (zh !== undefined ? zh : en) : DIL === 'en' ? en : tr;
