import AsyncStorage from '@react-native-async-storage/async-storage';

type CarType = 'hatchback' | 'sedan' | 'suv' | 'estate' | 'cabrio' | 'coupe' | 'minivan';

export interface Car {
    vehicleId: string;
    brand: string;
    model: string;
    productionYear: number;
    fuelType: 'electric' | 'hybrid' | 'diesel' | 'gasoline';
    carType: CarType;
    doors: number;
    trunkCapacity: number;
    color: string;
    dailyPrice: number;
    deposit: number;
    images: string[];
    coordinates: {
        latitude: number;
        longitude: number; 
    }
}

export const mockCars: Car[] = [
    {
        vehicleId: '1',
        brand: 'Toyota',
        model: 'Yaris',
        productionYear: 2025,
        fuelType: 'gasoline',
        carType: 'hatchback',
        doors: 4,
        trunkCapacity: 286,
        color: 'red',
        dailyPrice: 450,
        deposit: 1500,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/2020_Toyota_Yaris_Design_HEV_CVT_1.5_Front.jpg/960px-2020_Toyota_Yaris_Design_HEV_CVT_1.5_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2020_Toyota_Yaris_Design_HEV_CVT_1.5_Rear.jpg/960px-2020_Toyota_Yaris_Design_HEV_CVT_1.5_Rear.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/The_interior_of_Toyota_YARIS_HYBRID_G_2WD_%286AA-MXPH10-AHXGB%29.jpg/960px-The_interior_of_Toyota_YARIS_HYBRID_G_2WD_%286AA-MXPH10-AHXGB%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: {
            latitude: 55.4025,
            longitude: 10.3875
        }
    },
    {
        vehicleId: '2',
        brand: 'Volkswagen',
        model: 'Golf',
        productionYear: 2024,
        fuelType: 'hybrid',
        carType: 'hatchback',
        doors: 4,
        trunkCapacity: 381,
        color: 'silver',
        dailyPrice: 600,
        deposit: 2000,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/2020_Volkswagen_Golf_Style_1.5_Front.jpg/960px-2020_Volkswagen_Golf_Style_1.5_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/2020_Volkswagen_Golf_Style_1.5_Side.jpg/960px-2020_Volkswagen_Golf_Style_1.5_Side.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/2020_Volkswagen_Golf_Style_1.5_Rear.jpg/960px-2020_Volkswagen_Golf_Style_1.5_Rear.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Volkswagen_Golf_VIII_phase_2_%28int%C3%A9rieur%29.jpg/960px-Volkswagen_Golf_VIII_phase_2_%28int%C3%A9rieur%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: { 
            latitude: 55.3670, 
            longitude: 10.4280 
        }
    },
    {
        vehicleId: '3',
        brand: 'Skoda',
        model: 'Octavia',
        productionYear: 2025,
        fuelType: 'diesel',
        carType: 'estate',
        doors: 4,
        trunkCapacity: 600,
        color: 'blue',
        dailyPrice: 650,
        deposit: 2000,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/2021_Skoda_Octavia_SE_First_Edition_TSi_e-TEC_SA_1.0_Front.jpg/960px-2021_Skoda_Octavia_SE_First_Edition_TSi_e-TEC_SA_1.0_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/2021_Skoda_Octavia_SE_First_Edition_TSi_e-TEC_SA_1.0_Rear.jpg/960px-2021_Skoda_Octavia_SE_First_Edition_TSi_e-TEC_SA_1.0_Rear.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Skoda_Octavia_IV_interior.jpg/960px-Skoda_Octavia_IV_interior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: { 
            latitude: 55.3980, 
            longitude: 10.3920 
        }
    },
    {
        vehicleId: '4',
        brand: 'Kia',
        model: 'Sportage',
        productionYear: 2025,
        fuelType: 'hybrid',
        carType: 'suv',
        doors: 4,
        trunkCapacity: 587,
        color: 'green',
        dailyPrice: 800,
        deposit: 2500,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/2023_Kia_Sportage_X-Line_in_Jungle_Green%2C_Front_Right%2C_03-27-2022.jpg/960px-2023_Kia_Sportage_X-Line_in_Jungle_Green%2C_Front_Right%2C_03-27-2022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Kia_Sportage_nova.jpg/960px-Kia_Sportage_nova.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/2023_Kia_Sportage_X-Line_in_Jungle_Green%2C_Rear_Right%2C_03-27-2022.jpg/960px-2023_Kia_Sportage_X-Line_in_Jungle_Green%2C_Rear_Right%2C_03-27-2022.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Kia_Sportage_Signature_NQ5_PE_Black_%282%29.jpg/960px-Kia_Sportage_Signature_NQ5_PE_Black_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: { 
            latitude: 55.3820, 
            longitude: 10.4190 
        }
    },
    {
        vehicleId: '5',
        brand: 'Tesla',
        model: 'Model 3',
        productionYear: 2026,
        fuelType: 'electric',
        carType: 'sedan',
        doors: 4,
        trunkCapacity: 561,
        color: 'white',
        dailyPrice: 950,
        deposit: 3000,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/2021_Tesla_Model_3%2C_front_11.10.21.jpg/960px-2021_Tesla_Model_3%2C_front_11.10.21.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/White_Tesla_Model_3_%28side%29.jpg/960px-White_Tesla_Model_3_%28side%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/2021_Tesla_Model_3%2C_rear_11.10.21.jpg/960px-2021_Tesla_Model_3%2C_rear_11.10.21.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Tesla_Model_3_interior.jpg/960px-Tesla_Model_3_interior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: { 
            latitude: 55.3813, 
            longitude: 10.3725 
        }
    },
    {
        vehicleId: '6',
        brand: 'BMW',
        model: 'Series 3',
        productionYear: 2024,
        fuelType: 'gasoline',
        carType: 'sedan',
        doors: 4,
        trunkCapacity: 480,
        color: 'grey',
        dailyPrice: 1100,
        deposit: 4000,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/2019_BMW_320d_xDrive_M_Sport_2.0_Front.jpg/960px-2019_BMW_320d_xDrive_M_Sport_2.0_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/2019_BMW_320d_xDrive_M_Sport_2.0_Rear.jpg/960px-2019_BMW_320d_xDrive_M_Sport_2.0_Rear.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/2019_BMW_320d_xDrive_M_Sport_2.0_Interior.jpg/960px-2019_BMW_320d_xDrive_M_Sport_2.0_Interior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: { 
            latitude: 55.4038, 
            longitude: 10.3886 
        }
    },
    {
        vehicleId: '7',
        brand: 'Hyundai',
        model: 'i20',
        productionYear: 2025,
        fuelType: 'gasoline',
        carType: 'hatchback',
        doors: 4,
        trunkCapacity: 352,
        color: 'white',
        dailyPrice: 380,
        deposit: 1200,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Hyundai_i20_%28BC3%29_IMG_3552.jpg/960px-Hyundai_i20_%28BC3%29_IMG_3552.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Hyundai_i20_%28BC3%29_IMG_3542.jpg/960px-Hyundai_i20_%28BC3%29_IMG_3542.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Hyundai_i20_%28BC3%29_IMG_3541.jpg/960px-Hyundai_i20_%28BC3%29_IMG_3541.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/2020_Hyundai_i20_1.5_Asta_%28O%29_Diesel_%28India%29_interior.png/960px-2020_Hyundai_i20_1.5_Asta_%28O%29_Diesel_%28India%29_interior.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: {
            latitude: 55.3915,
            longitude: 10.3650
        }
    },
    {
        vehicleId: '8',
        brand: 'Volvo',
        model: 'XC60',
        productionYear: 2025,
        fuelType: 'hybrid',
        carType: 'suv',
        doors: 4,
        trunkCapacity: 483,
        color: 'silver',
        dailyPrice: 1200,
        deposit: 4500,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/2018_Volvo_XC60_R-Design_D5_P-Pulse_2.0_Front.jpg/960px-2018_Volvo_XC60_R-Design_D5_P-Pulse_2.0_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/2018_Volvo_XC60_R-Design_D5_P-Pulse_2.0_Rear.jpg/960px-2018_Volvo_XC60_R-Design_D5_P-Pulse_2.0_Rear.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/2017_Volvo_XC60_D4_R-Design_Automatic_2.0_Interior.jpg/960px-2017_Volvo_XC60_D4_R-Design_Automatic_2.0_Interior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: { 
            latitude: 55.3740, 
            longitude: 10.3980 
        }
    },
    {
        vehicleId: '9',
        brand: 'Audi',
        model: 'A4',
        productionYear: 2024,
        fuelType: 'diesel',
        carType: 'estate',
        doors: 4,
        trunkCapacity: 495,
        color: 'black',
        dailyPrice: 900,
        deposit: 3500,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/2023_Audi_A4_B9_Avant_Allroad_left_front_exterior_view.jpg/960px-2023_Audi_A4_B9_Avant_Allroad_left_front_exterior_view.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/2023_Audi_A4_B9_Avant_Allroad_-_left_side_view.jpg/960px-2023_Audi_A4_B9_Avant_Allroad_-_left_side_view.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/2023_Audi_A4_B9_Avant_Allroad_-_back_view.jpg/960px-2023_Audi_A4_B9_Avant_Allroad_-_back_view.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/2023_Audi_A4_B9_Avant_Allroad_-_Front_interior_view.jpg/960px-2023_Audi_A4_B9_Avant_Allroad_-_Front_interior_view.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: {
            latitude: 55.4110,
            longitude: 10.3790
        }
    },
    {
        vehicleId: '10',
        brand: 'Fiat',
        model: '500C',
        productionYear: 2025,
        fuelType: 'electric',
        carType: 'cabrio',
        doors: 2,
        trunkCapacity: 185,
        color: 'grey',
        dailyPrice: 420,
        deposit: 1500,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/2018_Fiat_500c_Pop_in_Granito_Grey%2C_front_right%2C_2026-08-08.jpg/960px-2018_Fiat_500c_Pop_in_Granito_Grey%2C_front_right%2C_2026-08-08.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/2018_Fiat_500c_Pop_in_Granito_Grey%2C_rear_right%2C_2026-08-08.jpg/960px-2018_Fiat_500c_Pop_in_Granito_Grey%2C_rear_right%2C_2026-08-08.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Fiat_500C_-_Flickr_-_David_Villarreal_Fern%C3%A1ndez_%286%29.jpg/960px-Fiat_500C_-_Flickr_-_David_Villarreal_Fern%C3%A1ndez_%286%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: { 
            latitude: 55.3945, 
            longitude: 10.4050 
        }
    },
    // New fictional vehicles added to populate the map across Odense
    {
        vehicleId: '11',
        brand: 'Mercedes-Benz',
        model: 'C-Class',
        productionYear: 2025,
        fuelType: 'hybrid',
        carType: 'sedan',
        doors: 4,
        trunkCapacity: 455,
        color: 'black',
        dailyPrice: 1150,
        deposit: 4200,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Mercedes-Benz_W206_IMG_6380.jpg/960px-Mercedes-Benz_W206_IMG_6380.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Mercedes-Benz_W206_IMG_6381.jpg/960px-Mercedes-Benz_W206_IMG_6381.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Mercedes-Benz_W206_Interior.jpg/960px-Mercedes-Benz_W206_Interior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: {
            latitude: 55.4085,
            longitude: 10.4012
        }
    },
    {
        vehicleId: '12',
        brand: 'Peugeot',
        model: '208',
        productionYear: 2024,
        fuelType: 'electric',
        carType: 'hatchback',
        doors: 5,
        trunkCapacity: 311,
        color: 'yellow',
        dailyPrice: 410,
        deposit: 1400,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/2020_Peugeot_208_GT_Line_PureTech_1.2_Front.jpg/960px-2020_Peugeot_208_GT_Line_PureTech_1.2_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/2020_Peugeot_208_GT_Line_PureTech_1.2_Rear.jpg/960px-2020_Peugeot_208_GT_Line_PureTech_1.2_Rear.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/2020_Peugeot_208_GT_Line_Interior.jpg/960px-2020_Peugeot_208_GT_Line_Interior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: {
            latitude: 55.3889,
            longitude: 10.3510
        }
    },
    {
        vehicleId: '13',
        brand: 'Ford',
        model: 'Mustang',
        productionYear: 2025,
        fuelType: 'gasoline',
        carType: 'coupe',
        doors: 2,
        trunkCapacity: 382,
        color: 'red',
        dailyPrice: 1350,
        deposit: 5000,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/2018_Ford_Mustang_GT_5.0_Front.jpg/960px-2018_Ford_Mustang_GT_5.0_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/2018_Ford_Mustang_GT_5.0_Rear.jpg/960px-2018_Ford_Mustang_GT_5.0_Rear.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/2018_Ford_Mustang_GT_5.0_Interior.jpg/960px-2018_Ford_Mustang_GT_5.0_Interior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: {
            latitude: 55.3962,
            longitude: 10.3765
        }
    },
    {
        vehicleId: '14',
        brand: 'Volkswagen',
        model: 'Multivan',
        productionYear: 2025,
        fuelType: 'diesel',
        carType: 'minivan',
        doors: 5,
        trunkCapacity: 763,
        color: 'white',
        dailyPrice: 1050,
        deposit: 3800,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/VW_Multivan_T7_1X7A6393.jpg/960px-VW_Multivan_T7_1X7A6393.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/VW_Multivan_T7_1X7A6395.jpg/960px-VW_Multivan_T7_1X7A6395.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: {
            latitude: 55.3715,
            longitude: 10.4410
        }
    },
    {
        vehicleId: '15',
        brand: 'Mazda',
        model: 'CX-5',
        productionYear: 2024,
        fuelType: 'gasoline',
        carType: 'suv',
        doors: 5,
        trunkCapacity: 522,
        color: 'red',
        dailyPrice: 780,
        deposit: 2600,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/2017_Mazda_CX-5_SE-L_Nav_2.0_Front.jpg/960px-2017_Mazda_CX-5_SE-L_Nav_2.0_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/2017_Mazda_CX-5_SE-L_Nav_2.0_Rear.jpg/960px-2017_Mazda_CX-5_SE-L_Nav_2.0_Rear.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/2017_Mazda_CX-5_Sport_Nav_Interior.jpg/960px-2017_Mazda_CX-5_Sport_Nav_Interior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: {
            latitude: 55.4150,
            longitude: 10.3580
        }
    },
    {
        vehicleId: '16',
        brand: 'Polestar',
        model: '2',
        productionYear: 2026,
        fuelType: 'electric',
        carType: 'sedan',
        doors: 5,
        trunkCapacity: 405,
        color: 'grey',
        dailyPrice: 920,
        deposit: 3000,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Polestar_2_IMG_3636.jpg/960px-Polestar_2_IMG_3636.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Polestar_2_IMG_3637.jpg/960px-Polestar_2_IMG_3637.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: {
            latitude: 55.3625,
            longitude: 10.3820
        }
    },
    {
        vehicleId: '17',
        brand: 'Renault',
        model: 'Clio',
        productionYear: 2024,
        fuelType: 'hybrid',
        carType: 'hatchback',
        doors: 5,
        trunkCapacity: 301,
        color: 'blue',
        dailyPrice: 390,
        deposit: 1300,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/2020_Renault_Clio_RS_Line_TCe_100_1.0_Front.jpg/960px-2020_Renault_Clio_RS_Line_TCe_100_1.0_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/2020_Renault_Clio_RS_Line_TCe_100_1.0_Rear.jpg/960px-2020_Renault_Clio_RS_Line_TCe_100_1.0_Rear.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/2020_Renault_Clio_RS_Line_Interior.jpg/960px-2020_Renault_Clio_RS_Line_Interior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: {
            latitude: 55.4060,
            longitude: 10.4220
        }
    },
    {
        vehicleId: '18',
        brand: 'Porsche',
        model: 'Taycan',
        productionYear: 2026,
        fuelType: 'electric',
        carType: 'coupe',
        doors: 4,
        trunkCapacity: 407,
        color: 'white',
        dailyPrice: 1650,
        deposit: 6000,
        images: [
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/2020_Porsche_Taycan_4S_79kWh_Front.jpg/960px-2020_Porsche_Taycan_4S_79kWh_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2020_Porsche_Taycan_4S_79kWh_Rear.jpg/960px-2020_Porsche_Taycan_4S_79kWh_Rear.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
            'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/2020_Porsche_Taycan_Turbo_S_Interior.jpg/960px-2020_Porsche_Taycan_Turbo_S_Interior.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail',
        ],
        coordinates: {
            latitude: 55.3905,
            longitude: 10.4315
        }
    }
];

const CACHE_KEY = '@cars_cache_v3';

// Save cars list to local cache
export const saveCarsToCache = async (cars: Car[]): Promise<void> => {
    try {
        const jsonValue = JSON.stringify(cars);
        await AsyncStorage.setItem(CACHE_KEY, jsonValue);
    } catch (e) {
        console.error('Error saving cars to cache:', e);
    }
};

// Retrieve cars list from local cache
export const getCarsFromCache = async (): Promise<Car[] | null> => {
    try {
        const jsonValue = await AsyncStorage.getItem(CACHE_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
        console.error('Error reading cars from cache:', e);
        return null;
    }
};