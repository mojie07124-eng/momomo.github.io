const productData = {
    fans: [
        { name: "Ventilatore", name_cn: "电风扇", image: "ventilatore" }
    ],
    storage: [
        { type: "SD", brand: "kingston", prices: { "8GB": 8.00, "16GB": 10.00, "32GB": 17.00, "64GB": 21.00, "128GB": 36.00, "256GB": 56.00 } },
        { type: "SD", brand: "SP", prices: { "8GB": 8.00, "16GB": 8.50, "32GB": 16.00, "64GB": 18.00, "128GB": 34.00 } },
        { type: "SD", brand: "Verbatim", prices: { "32GB": 14.00 } },
        { type: "USB", brand: "kingston", prices: { "16GB": 11.00, "32GB": 13.00, "64GB": 14.00, "128GB": 18.00, "256GB": 46.00 } },
        { type: "USB 2.0", brand: "SP", prices: { "8GB": 10.00, "16GB": 11.00, "32GB": 13.00, "64GB": 14.00 } },
        { type: "USB 3.2", brand: "SP", prices: { "32GB": 14.00, "64GB": 20.00 } },
        { type: "Hard disk", brand: "interno", prices: { "500GB": 35.00, "750GB": 50.00 } }
    ],
    fishing: [
        { name: "Canna da pesca", name_cn: "鱼竿", brand: "canna da pesca 2 pezzi", prices: { "180cm": 10.00, "240cm": 14.00, "270cm": 16.00, "300cm": 18.00 } },
        { name: "Canna da pesca", name_cn: "鱼竿", brand: "Canna da pesca classico lungabile", prices: { "210cm": 7.00, "240cm": 8.00, "270cm": 9.00, "300cm": 10.00, "360cm": 11.00 } },
        { name: "Canna da pesca", name_cn: "鱼竿", brand: "Canna da pesca carbone lusso", prices: { "210cm": 12.00, "240cm": 14.00, "270cm": 16.00, "300cm": 18.00, "360cm": 20.00 } }
    ],
    drillBits: [
        { name: "Punto da trapano", name_cn: "钻头", prices: {
            "210x5": 1.50, "210x5.5": 1.50, "210x6.5": 1.50, "210x7": 1.60, "210x8": 1.80, "210x9": 1.80, "210x10": 1.90,
            "210x12": 2.00, "210x13": 2.20, "210x14": 2.50, "210x16": 2.60, "210x18": 3.00, "210x20": 4.00, "210x22": 5.00,
            "210x24": 6.00, "210x25": 7.00, "210x26": 8.00, "210x28": 9.00, "210x30": 10.00, "210x32": 11.00,
            "260x6": 1.50, "260x6.5": 1.50, "260x7": 1.50, "260x8": 1.50, "260x9": 1.50, "260x10": 2.00, "260x12": 2.00,
            "260x13": 2.20, "260x14": 2.50, "260x16": 3.00, "260x18": 4.00, "260x20": 5.00, "260x22": 6.00, "260x24": 7.00,
            "260x25": 8.00, "260x26": 9.00, "260x28": 10.00, "260x30": 11.00, "260x32": 12.00,
            "500x8": 3.00, "500x10": 3.50, "500x12": 4.00, "500x14": 5.00, "500x16": 5.20, "500x24": 9.00,
            "600x20": 8.00, "600x22": 9.00, "600x25": 12.00, "600x30": 14.00,
            "800x10": 7.00, "800x12": 8.00, "800x14": 9.00, "800x16": 10.00, "800x18": 11.00, "800x20": 12.00, "800x22": 12.00,
            "800x24": 13.00, "800x25": 13.00, "800x28": 16.00, "800x30": 18.00, "800x32": 20.00,
            "1000x10": 8.00, "1000x12": 9.00, "1000x14": 11.00, "1000x16": 13.00, "1000x18": 14.00, "1000x20": 15.00,
            "1000x22": 17.00, "1000x24": 18.00, "1000x25": 20.00, "1000x26": 22.00, "1000x28": 24.00, "1000x30": 30.00,
            "1000x32": 36.00
        }}
    ],
    steellid: [
        { name: "Coperchio acciaio", name_cn: "铁锅盖", prices: {
            "16cm": 1.5, "18cm": 1.5, "20cm": 1.8, "22cm": 2.0, "24cm": 2.3, "26cm": 2.5,
            "28cm": 2.8, "30cm": 3.0, "32cm": 3.2, "34cm": 3.5, "36cm": 3.8, "38cm": 4.0, "40cm": 4.0
        }}
    ],
    lids: [
        { name: "Coperchio di vetro", name_cn: "玻璃盖", prices: {
            "18cm": 2.50, "20cm": 2.50, "22cm": 2.80, "24cm": 2.80,
            "26cm": 3.00, "28cm": 3.00, "30cm": 3.50, "32cm": 4.00, "34cm": 4.50
        }}
    ],
    tires: [
        { name: "Copertone bici", name_cn: "自行车轮胎", prices: {
            "14": 5.00, "16": 6.00,
            "20X1.75": 9.00, "20X2.125": 10.00,
            "24X1.75": 11.00, "24x1.95": 11.00, "24X2.125": 11.00,
            "26X1.3/8": 10.00, "26X1.50": 10.00, "26X1.75": 10.00,
            "26x1.95": 10.00, "26X2.125": 12.00, "26X2.235": 14.00,
            "27.5X1.95": 14.00,
            "28X1.25 - 700X32C": 12.00, "28X1.1/2": 12.00,
            "28X1.3/8 - 700X35C": 12.00,
            "29X2.125": 17.00, "700X23C": 12.00
        }}
    ],
    tireTable: [
        { name: "8.5×2", equiv: "50/75-6.1", tube: "8.5×2、8.5×2.125", model: "Xiaomi M365、Pro2" },
        { name: "8.5×2.125", equiv: "50/75-6.1", tube: "8.5×2、8.5×2.125", model: "Ninebot ES" },
        { name: "8.5×2.5", equiv: "60/70-6.1", tube: "8.5×2.5、8.5×2.125", model: "改装车" },
        { name: "9×2", equiv: "70/50-6.1", tube: "8.5×2、9×2", model: "Dualtron Togo" },
        { name: "10×2", equiv: "54-152", tube: "10×2、10×2.125", model: "老款 Kaabo" },
        { name: "10×2.125", equiv: "60/70-6.5", tube: "10×2、10×2.125、10×2.5", model: "Ninebot Max" },
        { name: "10×2.5", equiv: "60/70-6.5", tube: "10×2.125、10×2.5", model: "Kugoo、Aovo" },
        { name: "10×2.75", equiv: "70/65-6.5", tube: "10×2.5、10×2.75", model: "Kaabo Mantis" },
        { name: "10×3", equiv: "80/65-6", tube: "10×2.75、10×3", model: "Zero 10X" },
        { name: "11×3", equiv: "90/65-6.5", tube: "10×3、11×3", model: "Dualtron" },
        { name: "11×4", equiv: "100/55-6.5", tube: "11×3、11×4", model: "高性能车型" },
        { name: "12×2.125", equiv: "57-203", tube: "12×2.125、12×2.5", model: "部分长续航车" },
        { name: "12×2.5", equiv: "64-203", tube: "12×2.125、12×2.5", model: "越野款" },
        { name: "13×5", equiv: "135/55-7", tube: "13×5", model: "大型越野车" }
    ],
    tireReference: [
        { name: "8.5×2", cover: "覆盖 8.5×2 ~ 8.5×2.125" },
        { name: "10×2.125", cover: "覆盖 10×2 ~ 10×2.5" },
        { name: "10×2.75", cover: "覆盖 10×2.75 ~ 10×3" },
        { name: "11×3", cover: "覆盖 11×3 ~ 11×4" },
        { name: "12×2.5", cover: "覆盖大部分 12 寸" }
    ],
    tireMetric: [
        { metric: "50/75-6.1", inch: "8.5×2", note: "70 = 宽度 mm" },
        { metric: "60/70-6.5", inch: "10×2.125", note: "65 = 扁平比" },
        { metric: "70/65-6.5", inch: "10×2.75", note: "6.5 = 轮毂尺寸" },
        { metric: "90/65-6.5", inch: "11×3", note: "" }
    ],
    innerTubes: [
        { name: "Camera d'aria", name_cn: "内胎", prices: {
            "8.5X2.0_180": 5.00, "8.5X2.0_90": 5.00, "9X3.0-5.5_90": 7.50,
            "85/65-6.5_180": 7.50, "10X2.5_180": 6.00,
            "10X2.5_90": 6.00, "10X2/2.125/2.5_90": 6.00, "10X2.75-6.5_90": 7.50,
            "10X3255X80X80/65-6_90": 7.50
        }}
    ],
    tiresScooter: [
        { name: "Pneumatico", name_cn: "轮胎", prices: {
            "8.5X2": 10.00, "85/65=6.5": 20.00, "8.5x2 实心胎": 15.00,
            "10X2.5": 15.00, "10X2.5-6.5": 18.00, "10X2.5-6": 18.00,
            "HD60/70-6.5 V字": 18.00, "HD10X2.75=6.5 越野外胎": 18.00,
            "HD225X80 越野外胎": 20.00, "10X2.125 真空胎": 22.00,
            "250x45 正新真空胎": 22.00, "10x250 正新真空胎": 24.00,
            "HD9X3.0-5.5 越野真空胎": 20.00, "HD10X2.75-6.5 越野真空胎": 20.00
        }}
    ],
    wallpaper: [
        { name: "Carta da parete", name_cn: "壁纸", prices: { "200x45 cm": 1.80 } }
    ],
    cassette: [
        { name: "Cassetta", name_cn: "箱子", prices: {
            "11": 3.50, "12": 5.00, "13": 6.50, "14": 9.00,
            "15": 12.00, "16": 15.00, "17": 19.00
        }}
    ],
    ombrellone: [
        { name: "Ombrellone", name_cn: "遮阳伞", prices: {
            "85cm Anti UV/tubo fine": 7.00,
            "85cm Nylon": 13.00,
            "85cm Anti UV": 14.00,
            "100cm Anti UV": 17.00,
            "140cm Anti UV": 24.00
        }}
    ]
};

function searchProduct() {
    const input = document.querySelector('input');
    const query = input.value.trim().toLowerCase();
    
    if (!query) {
        alert('请输入商品名称 / Inserisci il nome del prodotto');
        return;
    }
    
    let tableHtml = '<table border="1" cellpadding="5" style="border-collapse:collapse; text-align:center; margin:20px auto; font-family:Arial; width:90%;">';
    tableHtml += '<tr><th>类型 / Tipo</th><th>品牌 / Marca</th><th>规格 / Specifica</th><th>价格 / Prezzo</th></tr>';
    
    productData.fans.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.name_cn.includes(query)) {
            tableHtml += `<tr>
                <td colspan="4">< img src="${item.image}" style="width:300px; height:auto; border-radius:8px;"></td>
            </tr>`;
        }
    });
    
    productData.storage.forEach(item => {
        if (item.type.toLowerCase().includes(query) || item.brand.toLowerCase().includes(query)) {
            Object.entries(item.prices).forEach(([spec, price]) => {
                tableHtml += `<tr><td>${item.type}</td><td>${item.brand}</td><td>${spec}</td><td>€${price.toFixed(2)}</td></tr>`;
            });
        }
    });
    
    productData.fishing.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.name_cn.includes(query) || item.brand.toLowerCase().includes(query)) {
            Object.entries(item.prices).forEach(([spec, price]) => {
                tableHtml += `<tr><td>${item.name}</td><td>${item.brand}</td><td>${spec}</td><td>€${price.toFixed(2)}</td></tr>`;
            });
        }
    });
    
    productData.drillBits.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.name_cn.includes(query)) {
            Object.entries(item.prices).forEach(([spec, price]) => {
                tableHtml += `<tr><td>Punto da trapano</td><td>钻头</td><td>${spec}</td><td>€${price.toFixed(2)}</td></tr>`;
            });
        }
    });
    
    productData.steellid.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.name_cn.includes(query)) {
            Object.entries(item.prices).forEach(([spec, price]) => {
                tableHtml += `<tr><td>Coperchio acciaio</td><td>铁锅盖</td><td>${spec}</td><td>€${price.toFixed(2)}</td></tr>`;
            });
        }
    });
    
    productData.lids.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.name_cn.includes(query)) {
            Object.entries(item.prices).forEach(([spec, price]) => {
                tableHtml += `<tr><td>Coperchio di vetro</td><td>玻璃盖</td><td>${spec}</td><td>€${price.toFixed(2)}</td></tr>`;
            });
        }
    });
    
    productData.tires.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.name_cn.includes(query)) {
            Object.entries(item.prices).forEach(([spec, price]) => {
                if (price !== null) {
                    tableHtml += `<tr><td>Copertone bici</td><td>自行车轮胎</td><td>${spec}</td><td>€${price.toFixed(2)}</td></tr>`;
                }
            });
        }
    });
    
    productData.innerTubes.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.name_cn.includes(query)) {
            Object.entries(item.prices).forEach(([spec, price]) => {
                if (price !== null) {
                    tableHtml += `<tr><td>Camera d'aria</td><td>内胎</td><td>${spec}</td><td>€${price.toFixed(2)}</td></tr>`;
                }
            });
        }
    });
    
    productData.tiresScooter.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.name_cn.includes(query)) {
            Object.entries(item.prices).forEach(([spec, price]) => {
                tableHtml += `<tr><td>Pneumatico</td><td>轮胎</td><td>${spec}</td><td>€${price.toFixed(2)}</td></tr>`;
            });
        }
    });
    
    productData.wallpaper.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.name_cn.includes(query)) {
            Object.entries(item.prices).forEach(([spec, price]) => {
                tableHtml += `<tr><td>Carta da parete</td><td>壁纸</td><td>${spec}</td><td>€${price.toFixed(2)}</td></tr>`;
            });
        }
    });
    
    productData.cassette.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.name_cn.includes(query)) {
            Object.entries(item.prices).forEach(([spec, price]) => {
                tableHtml += `<tr><td>Cassetta</td><td>箱子</td><td>${spec}</td><td>€${price.toFixed(2)}</td></tr>`;
            });
        }
    });

    productData.ombrellone.forEach(item => {
        if (item.name.toLowerCase().includes(query) || item.name_cn.includes(query)) {
            Object.entries(item.prices).forEach(([spec, price]) => {
                tableHtml += `<tr><td>Ombrellone</td><td>遮阳伞</td><td>${spec}</td><td>€${price.toFixed(2)}</td></tr>`;
            });
        }
    });
    
    if (query.includes('滑板车') || 
        query.includes('轮胎') || 
        query.includes('monopattino') || 
        query.includes('pneumatico') ||
        query.includes('tire') ||
        query.includes('外胎') ||
        query.includes('规格表')) {
        
        tableHtml += `<tr><th colspan="4" style="background-color:#3498db; color:white; font-size:16px;">🛴Monopattino/ Tabella Pneumatici</th></tr>`;
        tableHtml += `<tr><th style="background-color:#ecf0f1;">外胎标注</th><th style="background-color:#ecf0f1;">等效规格</th><th style="background-color:#ecf0f1;">常见可通用内胎</th><th style="background-color:#ecf0f1;">常见车型</th></tr>`;
        
        productData.tireTable.forEach(item => {
            tableHtml += `<tr>
                <td><b>${item.name}</b></td>
                <td>${item.equiv}</td>
                <td>${item.tube}</td>
                <td>${item.model}</td>
            </tr>`;
        });
        
        tableHtml += `<tr><th colspan="4" style="background-color:#2ecc71; color:white; font-size:14px;">📌 常备规格参考 </th></tr>`;
        tableHtml += `<tr><th style="background-color:#ecf0f1;">规格</th><th style="background-color:#ecf0f1;">覆盖范围</th><th colspan="2" style="background-color:#ecf0f1;"></th></tr>`;
        
        productData.tireReference.forEach(item => {
            tableHtml += `<tr>
                <td><b>${item.name}</b></td>
                <td>${item.cover}</td>
                <td colspan="2"></td>
            </tr>`;
        });
        
        tableHtml += `<tr><th colspan="4" style="background-color:#e67e22; color:white; font-size:14px;">📐 公制换算参考 </th></tr>`;
        tableHtml += `<tr><th style="background-color:#ecf0f1;">公制</th><th style="background-color:#ecf0f1;">英寸</th><th style="background-color:#ecf0f1;">说明</th><th style="background-color:#ecf0f1;"></th></tr>`;
        
        productData.tireMetric.forEach(item => {
            tableHtml += `<tr>
                <td><b>${item.metric}</b></td>
                <td>${item.inch}</td>
                <td>${item.note}</td>
                <td></td>
            </tr>`;
        });
    }
    
    tableHtml += '</table>';
    
    if (tableHtml.includes('<tr><td>') || tableHtml.includes('🛴')) {
        const win = window.open('', '_blank', 'width=900,height=600');
        win.document.write('<html><head><title>查询结果 / Risultati Ricerca</title>');
        win.document.write('<style>body{font-family:Arial;padding:20px;} table{width:100%;} th,td{padding:8px;}</style>');
        win.document.write('</head><body>' + tableHtml + '</body></html>');
        win.document.close();
    } else {
        alert('未找到匹配的商品 / Nessun prodotto trovato');
    }
}