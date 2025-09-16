
let firstName = ["bilal", "Alia", "Yahea", "Masa", "Ahmad", "Roaa", "Taha", "Nour ", "Esraa", "Yazan", "mahmoud ", "Emad ", "Rawan ", "nasrallah ", "Khoder ", "Ibrahim ", "Khoudr ", "Mahmoud ", "Sidra"];

let lastName = ["daadaa", "Al-Gazawi", "Zedan", "Alshamali", "Adi", "Dada", "alkam", "Issa", "Hindauoi", "Kassar", "Al Zenbarakji", "hammoud", "Albinni", "Alhalabi", "abo sfeir", "Al-Hamwi", "Haji", "Ibrahim", "ataya"];

// افترض أن اسمك هو "bilal" وكنية "daadaa"
let searchFirstName = "bilal";
let searchLastName = "daadaa";

// نبحث عن الاسم الأول والكنية في المصفوفتين
for (let i = 0; i < firstName.length; i++) {
    if (firstName[i].trim().toLowerCase() === searchFirstName.toLowerCase()) {
        for (let j = 0; j < lastName.length; j++) {
            if (lastName[j].trim().toLowerCase() === searchLastName.toLowerCase()) {
                console.log("الاسم الكامل هو: " + firstName[i].trim() + " " + lastName[j].trim());
                break;
            }
        }
        break;
    }
}
