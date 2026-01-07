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
var format_LapakGIS_Batas_Kecamatan_2024_0 = new ol.format.GeoJSON();
var features_LapakGIS_Batas_Kecamatan_2024_0 = format_LapakGIS_Batas_Kecamatan_2024_0.readFeatures(json_LapakGIS_Batas_Kecamatan_2024_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LapakGIS_Batas_Kecamatan_2024_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_LapakGIS_Batas_Kecamatan_2024_0.addFeatures(features_LapakGIS_Batas_Kecamatan_2024_0);var lyr_LapakGIS_Batas_Kecamatan_2024_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_LapakGIS_Batas_Kecamatan_2024_0, 
                style: style_LapakGIS_Batas_Kecamatan_2024_0,
    title: 'LapakGIS_Batas_Kecamatan_2024<br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_0_0.png" />  51.0000 - 503.2000 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_0_1.png" />  503.2000 - 955.4000 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_0_2.png" />  955.4000 - 1407.6000 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_0_3.png" />  1407.6000 - 1859.8000 <br />\
    <img src="styles/legend/LapakGIS_Batas_Kecamatan_2024_0_4.png" />  1859.8000 - 2312.0000 <br />'
        });var format_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1 = new ol.format.GeoJSON();
var features_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1 = format_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1.readFeatures(json_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1.addFeatures(features_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1);var lyr_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1, 
                style: style_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1,
    title: 'Persebaran Jumlah Sekolah, Guru, dan Murid SMP di Bawah Kementrian dan Kebudayaan Menurut Kecamatan di Kabupaten Ponorogo 2024<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1_0.png" />  51 - 503 = Paling Rendah<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1_1.png" />  503 - 955 = Rendah<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1_2.png" />  955 - 1408 = Menengah<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1_3.png" />  1408 - 1860 = Tinggi<br />\
    <img src="styles/legend/PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1_4.png" />  1860 - 2312 = Palingg Tinggi<br />'
        });

lyr_LapakGIS_Batas_Kecamatan_2024_0.setVisible(true);lyr_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1.setVisible(true);
var layersList = [baseLayer,lyr_LapakGIS_Batas_Kecamatan_2024_0,lyr_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1];
lyr_LapakGIS_Batas_Kecamatan_2024_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'JMSKSMPNGR': 'JMSKSMPNGR', 'JMSKSMPSWS': 'JMSKSMPSWS', 'JMSNGR+SWS': 'JMSNGR+SWS', 'JMGRNGRI': 'JMGRNGRI', 'JMGRSWSTA': 'JMGRSWSTA', 'JMGNGR+SWS': 'JMGNGR+SWS', 'JMMRDNGR': 'JMMRDNGR', 'JMMRDSWST': 'JMMRDSWST', 'JMRDNG+SWS': 'JMRDNG+SWS', });
lyr_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'JMSKSMPNGR': 'JMSKSMPNGR', 'JMSKSMPSWS': 'JMSKSMPSWS', 'JMSNGR+SWS': 'JMSNGR+SWS', 'JMGRNGRI': 'JMGRNGRI', 'JMGRSWSTA': 'JMGRSWSTA', 'JMGNGR+SWS': 'JMGNGR+SWS', 'JMMRDNGR': 'JMMRDNGR', 'JMMRDSWST': 'JMMRDSWST', 'JMRDNG+SWS': 'JMRDNG+SWS', });
lyr_LapakGIS_Batas_Kecamatan_2024_0.set('fieldImages', {'WADMKC': 'TextEdit', 'JMSKSMPNGR': 'TextEdit', 'JMSKSMPSWS': 'TextEdit', 'JMSNGR+SWS': 'TextEdit', 'JMGRNGRI': 'TextEdit', 'JMGRSWSTA': 'TextEdit', 'JMGNGR+SWS': 'TextEdit', 'JMMRDNGR': 'TextEdit', 'JMMRDSWST': 'TextEdit', 'JMRDNG+SWS': 'TextEdit', });
lyr_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1.set('fieldImages', {'WADMKC': 'TextEdit', 'JMSKSMPNGR': 'TextEdit', 'JMSKSMPSWS': 'TextEdit', 'JMSNGR+SWS': 'TextEdit', 'JMGRNGRI': 'TextEdit', 'JMGRSWSTA': 'TextEdit', 'JMGNGR+SWS': 'TextEdit', 'JMMRDNGR': 'TextEdit', 'JMMRDSWST': 'TextEdit', 'JMRDNG+SWS': 'TextEdit', });
lyr_LapakGIS_Batas_Kecamatan_2024_0.set('fieldLabels', {'WADMKC': 'inline label', 'JMSKSMPNGR': 'inline label', 'JMSKSMPSWS': 'inline label', 'JMSNGR+SWS': 'inline label', 'JMGRNGRI': 'inline label', 'JMGRSWSTA': 'inline label', 'JMGNGR+SWS': 'inline label', 'JMMRDNGR': 'inline label', 'JMMRDSWST': 'inline label', 'JMRDNG+SWS': 'inline label', });
lyr_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1.set('fieldLabels', {'WADMKC': 'inline label', 'JMSKSMPNGR': 'inline label', 'JMSKSMPSWS': 'inline label', 'JMSNGR+SWS': 'inline label', 'JMGRNGRI': 'inline label', 'JMGRSWSTA': 'inline label', 'JMGNGR+SWS': 'inline label', 'JMMRDNGR': 'inline label', 'JMMRDSWST': 'inline label', 'JMRDNG+SWS': 'inline label', });
lyr_PersebaranJumlahSekolahGurudanMuridSMPdiBawahKementriandanKebudayaanMenurutKecamatandiKabupatenPonorogo2024_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});