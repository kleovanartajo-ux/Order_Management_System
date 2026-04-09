const db = require('./config/db');

const rawData = `Juan Dela Cruz — juan.delacruz01@gmail.com
 — 0917-345-1287
Maria Santos — maria.santos22@yahoo.com
 — 0928-556-7743
Jose Reyes — jose.reyes88@gmail.com
 — 0919-223-6675
Ana Lopez — ana.lopez14@outlook.com
 — 0935-998-2341
Carlo Mendoza — carlo.mendoza07@gmail.com
 — 0916-442-8890
Liza Ramos — liza.ramos55@yahoo.com
 — 0927-661-1203
Mark Bautista — mark.bautista90@gmail.com
 — 0918-734-5562
Angelica Cruz — angelica.cruz31@gmail.com
 — 0933-445-7788
Daniel Garcia — daniel.garcia66@yahoo.com
 — 0917-221-9034
Joyce Navarro — joyce.navarro19@gmail.com
 — 0929-553-6677
Kevin Flores — kevin.flores82@gmail.com
 — 0915-339-1120
Patricia Aquino — patricia.aquino27@yahoo.com
 — 0936-777-9012
Ronald Castillo — ronald.castillo03@gmail.com
 — 0918-882-4412
Sheila Torres — sheila.torres91@outlook.com
 — 0927-664-2201
Victor Perez — victor.perez74@gmail.com
 — 0919-110-3345
Karen Gutierrez — karen.gutierrez58@yahoo.com
 — 0932-448-7781
Alvin Morales — alvin.morales12@gmail.com
 — 0916-998-0012
Diana Herrera — diana.herrera39@gmail.com
 — 0928-553-8822
Edgar Chavez — edgar.chavez46@yahoo.com
 — 0917-665-9933
Michelle Vargas — michelle.vargas25@gmail.com
 — 0935-774-2209
Bryan Dominguez — bryan.dominguez11@gmail.com
 — 0918-909-4432
Rochelle Salazar — rochelle.salazar08@yahoo.com
 — 0929-888-6641
Patrick Nunez — patrick.nunez77@gmail.com
 — 0916-321-7788
Nina Padilla — nina.padilla60@gmail.com
 — 0933-555-1002
Jerome Espinoza — jerome.espinoza15@yahoo.com
 — 0919-432-8899
Carla Robles — carla.robles44@gmail.com
 — 0927-221-7765
Dennis Valdez — dennis.valdez33@gmail.com
 — 0917-789-6543
Grace Alvarado — grace.alvarado09@yahoo.com
 — 0936-664-2210
Leo Serrano — leo.serrano70@gmail.com
 — 0915-442-7780
Ivy Cabrera — ivy.cabrera18@gmail.com
 — 0928-993-6655
Oscar Villanueva — oscar.villanueva52@yahoo.com
 — 0918-111-2098
Hannah Mercado — hannah.mercado13@gmail.com
 — 0935-444-7712
Noel Figueroa — noel.figueroa36@gmail.com
 — 0916-887-5501
Bianca Soriano — bianca.soriano21@yahoo.com
 — 0929-334-8810
Ruben Galvez — ruben.galvez63@gmail.com
 — 0917-772-6654
Trisha Manalo — trisha.manalo17@gmail.com
 — 0932-559-9931
Gilbert Palma — gilbert.palma80@yahoo.com
 — 0919-998-7713
Aira Macapagal — aira.macapagal29@gmail.com
 — 0927-441-2289
Hector Lim — hector.lim41@gmail.com
 — 0915-223-9090
Janine Ong — janine.ong34@yahoo.com
 — 0936-882-6644
Paul Tan — paul.tan10@gmail.com
 — 0918-664-7782
Vanessa Chua — vanessa.chua57@yahoo.com
 — 0928-110-5566
Eric Sy — eric.sy26@gmail.com
 — 0916-333-2211
Clarisse Co — clarisse.co73@gmail.com
 — 0935-667-8890
Marvin Go — marvin.go05@yahoo.com
 — 0919-444-1122
Denise Uy — denise.uy62@gmail.com
 — 0927-555-7789
Lester Dy — lester.dy48@gmail.com
 — 0917-999-3344
Camille Ang — camille.ang23@yahoo.com
 — 0933-221-5567
Francis Kho — francis.kho91@gmail.com
 — 0915-888-6677
Elaine Yap — elaine.yap37@gmail.com
 — 0929-777-2200`;

async function seed() {
    const lines = rawData.split('\n');
    const customers = [];
    
    for (let i = 0; i < lines.length; i += 2) {
        const nameEmail = lines[i].split(' — ');
        const phoneLine = lines[i+1].replace(' — ', '').trim();
        
        const fullName = nameEmail[0].trim();
        const email = nameEmail[1].trim();
        
        // Split name into first and last
        const nameParts = fullName.split(' ');
        const firstName = nameParts[0];
        const lastName = nameParts.slice(1).join(' ');
        
        customers.push([firstName, lastName, email, phoneLine]);
    }

    try {
        console.log(`Starting to seed ${customers.length} customers...`);
        for (const customer of customers) {
            await db.query(
                'INSERT IGNORE INTO CUSTOMERS (first_name, last_name, email, phone) VALUES (?, ?, ?, ?)',
                customer
            );
        }
        console.log('✅ Successfully added customers to the database!');
    } catch (err) {
        console.error('❌ Error seeding customers:', err.message);
    } finally {
        process.exit();
    }
}

seed();
