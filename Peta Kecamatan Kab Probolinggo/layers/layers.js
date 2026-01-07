var wms_layers = [];
var baseLayer = new ol.layer.Group({
    'title': '',
    layers: [
new ol.layer.Tile({
    'title': 'OSM DE',
    'type': 'base',
    source: new ol.source.XYZ({
        url: 'http://tile.openstreetmap.de/tiles/osmde/{z}/{x}/{y}.png',
        attributions: [new ol.Attribution({html: '&copy; <a href="http://openstreetmap.org">OpenStreetMap</a> contributors,<a href="http://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>'})]
    })
})
]
});
var format_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0 = new ol.format.GeoJSON();
var features_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0 = format_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0.readFeatures(json_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0.addFeatures(features_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0);var lyr_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0, 
                style: style_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0,
    title: 'Persebaran Jumlah Sekolah, Guru Murid SMP dibawah KEMDIKBUD Menurut Kec Di Kab Probolinggo 2024<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_0.png" /> Bantaran<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_1.png" /> Banyuanyar<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_2.png" /> Besuk<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_3.png" /> Dringu<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_4.png" /> Gading<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_5.png" /> Gending<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_6.png" /> Kotaanyar<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_7.png" /> Kraksaan<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_8.png" /> Krejengan<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_9.png" /> Krucil<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_10.png" /> Kuripan<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_11.png" /> Leces<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_12.png" /> Lumbang<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_13.png" /> Maron<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_14.png" /> Paiton<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_15.png" /> Pakuniran<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_16.png" /> Pejarakan<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_17.png" /> Probolinggo<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_18.png" /> Sukapura<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_19.png" /> Sumber<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_20.png" /> Sumberasih<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_21.png" /> Tegalsiwalan<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_22.png" /> Tiris<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_23.png" /> Tongas<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0_24.png" /> Wonomerto<br />'
        });

lyr_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0.setVisible(true);
var layersList = [baseLayer,lyr_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0];
lyr_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'JMSKSMPNGR': 'JMSKSMPNGR', 'JMSKSMPSWS': 'JMSKSMPSWS', 'JMSNGR+SWS': 'JMSNGR+SWS', 'JMGRNGRI': 'JMGRNGRI', 'JMGRSWSTA': 'JMGRSWSTA', 'JMGNGR+SWS': 'JMGNGR+SWS', 'JMMRDNGR': 'JMMRDNGR', 'JMMRDSWST': 'JMMRDSWST', 'JMRDNG+SWS': 'JMRDNG+SWS', });
lyr_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0.set('fieldImages', {'WADMKC': 'TextEdit', 'JMSKSMPNGR': 'TextEdit', 'JMSKSMPSWS': 'TextEdit', 'JMSNGR+SWS': 'TextEdit', 'JMGRNGRI': 'TextEdit', 'JMGRSWSTA': 'TextEdit', 'JMGNGR+SWS': 'TextEdit', 'JMMRDNGR': 'TextEdit', 'JMMRDSWST': 'TextEdit', 'JMRDNG+SWS': 'TextEdit', });
lyr_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0.set('fieldLabels', {'WADMKC': 'inline label', 'JMSKSMPNGR': 'inline label', 'JMSKSMPSWS': 'inline label', 'JMSNGR+SWS': 'inline label', 'JMGRNGRI': 'inline label', 'JMGRSWSTA': 'inline label', 'JMGNGR+SWS': 'inline label', 'JMMRDNGR': 'inline label', 'JMMRDSWST': 'inline label', 'JMRDNG+SWS': 'inline label', });
lyr_PersebaranJumlahSekolahGuruMuridSMPdibawahKEMDIKBUDMenurutKecDiKabProbolinggo2024_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});