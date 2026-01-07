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
var format_JumlahGuruNegeridanSwasta_0 = new ol.format.GeoJSON();
var features_JumlahGuruNegeridanSwasta_0 = format_JumlahGuruNegeridanSwasta_0.readFeatures(json_JumlahGuruNegeridanSwasta_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JumlahGuruNegeridanSwasta_0 = new ol.source.Vector({
    attributions: [new ol.Attribution({html: '<a href=""></a>'})],
});
jsonSource_JumlahGuruNegeridanSwasta_0.addFeatures(features_JumlahGuruNegeridanSwasta_0);var lyr_JumlahGuruNegeridanSwasta_0 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_JumlahGuruNegeridanSwasta_0, 
                style: style_JumlahGuruNegeridanSwasta_0,
    title: 'Jumlah Guru Negeri dan Swasta<br />\
    <img src="styles/legend/JumlahGuruNegeridanSwasta_0_0.png" /> Rendah<br />\
    <img src="styles/legend/JumlahGuruNegeridanSwasta_0_1.png" /> Sedang <br />\
    <img src="styles/legend/JumlahGuruNegeridanSwasta_0_2.png" /> Tinggi<br />'
        });

lyr_JumlahGuruNegeridanSwasta_0.setVisible(true);
var layersList = [baseLayer,lyr_JumlahGuruNegeridanSwasta_0];
lyr_JumlahGuruNegeridanSwasta_0.set('fieldAliases', {'WADMKC': 'WADMKC', 'JMSKSMPNGR': 'JMSKSMPNGR', 'JMSKSMPSWS': 'JMSKSMPSWS', 'JMSNGR+SWS': 'JMSNGR+SWS', 'JMGRNGRI': 'JMGRNGRI', 'JMGRSWSTA': 'JMGRSWSTA', 'JMGNGR+SWS': 'JMGNGR+SWS', 'JMMRDNGR': 'JMMRDNGR', 'JMMRDSWST': 'JMMRDSWST', 'JMRDNG+SWS': 'JMRDNG+SWS', });
lyr_JumlahGuruNegeridanSwasta_0.set('fieldImages', {'WADMKC': 'TextEdit', 'JMSKSMPNGR': 'TextEdit', 'JMSKSMPSWS': 'TextEdit', 'JMSNGR+SWS': 'TextEdit', 'JMGRNGRI': 'TextEdit', 'JMGRSWSTA': 'TextEdit', 'JMGNGR+SWS': 'TextEdit', 'JMMRDNGR': 'TextEdit', 'JMMRDSWST': 'TextEdit', 'JMRDNG+SWS': 'TextEdit', });
lyr_JumlahGuruNegeridanSwasta_0.set('fieldLabels', {'WADMKC': 'inline label', 'JMSKSMPNGR': 'inline label', 'JMSKSMPSWS': 'inline label', 'JMSNGR+SWS': 'inline label', 'JMGRNGRI': 'inline label', 'JMGRSWSTA': 'inline label', 'JMGNGR+SWS': 'inline label', 'JMMRDNGR': 'inline label', 'JMMRDSWST': 'inline label', 'JMRDNG+SWS': 'inline label', });
lyr_JumlahGuruNegeridanSwasta_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});