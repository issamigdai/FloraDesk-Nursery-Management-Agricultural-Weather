import { getData, requestCityWeather } from "./api.js";

let allPlants = [];

async function displayPlants(data) {
    const container = document.getElementById('container')
    if (data.length === 0) {
        container.innerHTML = `<p class="text-gray-500">No plants found.</p>`;
        return;
    }
    let html = ''
    data.forEach(plant => {
        html += `<article class="product-card flex w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
    <img src="${plant.image}" alt="${plant.name}" class="h-48 w-full object-cover">
    <div class="flex flex-col gap-4 px-4 py-4">
      <div class="flex flex-row justify-between items-center">
        <div class="flex flex-col gap-1">
            <h3 class="text-xl font-bold text-gray-900">${plant.name}</h3>
            <p class="text-sm text-gray-500">${plant.scientificName}</p>
            <p class="text-sm text-gray-500">${plant.category}</p>
        </div>
        <span class="${plant.quantity <= 5 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'} px-2 py-1 rounded-full text-xs font-semibold">${plant.quantity <= 5 ? 'Stock critique' : 'En stock'}</span>
      </div>  
        <div class="flex items-center justify-between">
            <span class="text-sm font-medium text-red-700 bg-red-200 px-2 py-1 rounded-2xl">${plant.quantity} in stock</span>
            <div class="flex items-center gap-3">
                <button type="button" aria-label="Edit plant"
                 class="rounded-md px-1 py-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
    </button>
    <button type="button" aria-label="Delete plant"
        class="rounded-md px-1 py-1 text-red-600 hover:bg-red-50 hover:text-red-700">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 6h18" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
        </svg>
    </button>
</div>
        </div>
        <p class="flex items-center gap-1.5">
            <span class="text-2xl font-bold text-green-700">${plant.price} DH</span>
            <span class="text-sm text-gray-500">/ plant</span>
        </p>
    </div>
</article>`
    })
    container.innerHTML = html
}

// async function wheatherDisplay(city) {
//     const data = await requestCityWeather(city)
//     const wheatherContainer = document.getElementById('meteo-display')

//     wheatherContainer.innerHTML = `<label class="text-[#96FD76] font-sans">Conditions</label>
//                     <div class="flex p-4 flex-row gap-4 items-center bg-white rounded-2xl shadow">
//                         <div class="flex flex-col gap-1 text-center">
//                             <span class="text-3xl font-bold font-sans">${data.temperature_2m}°C</span>
//                             <small class="font-sans">${data.temperature_2m >= 20 ? "Sunny" : "Cloudy"}</small>
//                         </div>
//                         <div class="flex flex-col gap-1 text-center">
//                             <div class="flex flex-row gap-1">
//                                 <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
//                                     xmlns="http://www.w3.org/2000/svg">
//                                     <g clip-path="url(#clip0_15_834)">
//                                         <path
//                                             d="M1.99999 5.33333H10C10.3956 5.33333 10.7822 5.21603 11.1111 4.99627C11.44 4.77651 11.6964 4.46415 11.8478 4.0987C11.9991 3.73324 12.0387 3.33111 11.9616 2.94315C11.8844 2.55519 11.6939 2.19882 11.4142 1.91912C11.1345 1.63941 10.7781 1.44893 10.3902 1.37176C10.0022 1.29459 9.60008 1.33419 9.23463 1.48557C8.86918 1.63695 8.55682 1.89329 8.33706 2.22219C8.11729 2.55109 8 2.93777 8 3.33333M1.33333 8H12.6667C13.0622 8 13.4489 8.11729 13.7778 8.33706C14.1067 8.55682 14.363 8.86918 14.5144 9.23463C14.6658 9.60008 14.7054 10.0022 14.6282 10.3902C14.5511 10.7781 14.3606 11.1345 14.0809 11.4142C13.8012 11.6939 13.4448 11.8844 13.0568 11.9616C12.6689 12.0387 12.2667 11.9991 11.9013 11.8478C11.5358 11.6964 11.2235 11.44 11.0037 11.1111C10.784 10.7822 10.6667 10.3956 10.6667 10M2.66666 10.6667H5.33333C5.72889 10.6667 6.11557 10.784 6.44447 11.0037C6.77337 11.2235 7.02971 11.5358 7.18109 11.9013C7.33246 12.2667 7.37207 12.6689 7.2949 13.0568C7.21773 13.4448 7.02725 13.8012 6.74754 14.0809C6.46784 14.3606 6.11147 14.5511 5.72351 14.6282C5.33555 14.7054 4.93341 14.6658 4.56796 14.5144C4.20251 14.363 3.89015 14.1067 3.67039 13.7778C3.45063 13.4489 3.33333 13.0622 3.33333 12.6667"
//                                             stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"
//                                             stroke="#2563B8" />
//                                     </g>
//                                     <defs>
//                                         <clipPath id="clip0_15_834">
//                                             <rect width="16" height="16" fill="white" />
//                                         </clipPath>
//                                     </defs>
//                                 </svg>
//                                 <span class="font-sans">${data.wind_speed_10m} km/h</span>
//                             </div>
//                             <div class="flex flex-row gap-1">
//                                 <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
//                                     xmlns="http://www.w3.org/2000/svg">
//                                     <path
//                                         d="M7.99999 2C9.99999 4.66667 12.6667 7.33333 12.6667 10C12.6667 11.2377 12.175 12.4247 11.2998 13.2998C10.4247 14.175 9.23767 14.6667 7.99999 14.6667C6.76232 14.6667 5.57533 14.175 4.70016 13.2998C3.82499 12.4247 3.33333 11.2377 3.33333 10C3.33333 7.33333 5.99999 4.66667 7.99999 2Z"
//                                         stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"
//                                         stroke="#2563B8" />
//                                 </svg>
//                                 <span class="font-sans">${data.precipitation} mm rain</span>
//                             </div>
//                         </div>
//                     </div>`
// }

// function getCategories(data) {
//     const categories = []
//     data.forEach(plant => {
//         if (!categories.includes(plant.category)) {
//             categories.push(plant.category)
//         }
//     })
//     let html = '<option value="all">All categories</option>'
//     categories.forEach(category => {
//         html += `<option value="${category}">${category}</option>`
//     })
//     document.getElementById('category').innerHTML = html
// }

// function updateDisplay() {
//     const searchText = document.getElementById('search').value.trim().toLowerCase()
//     const categoryValue = document.getElementById('category').value
//     const sortValue = document.getElementById('sort').value

//     let result = [...allPlants]
//     result = result.filter(plant => plant.name.toLowerCase().includes(searchText))
//     if (categoryValue !== 'all') {
//         result = result.filter(plant => plant.category === categoryValue)
//     }
//     if (sortValue === 'name-asc') {
//         result.sort((a, b) => {
//             const nameA = a.name.toLowerCase();
//             const nameB = b.name.toLowerCase();
//             return nameA < nameB ? -1 : nameA > nameB ? 1 : 0;
//         });
//     } else if (sortValue === 'name-desc') {
//         result.sort((a, b) => {
//             const nameA = a.name.toLowerCase();
//             const nameB = b.name.toLowerCase();
//             return nameA > nameB ? -1 : nameA < nameB ? 1 : 0;
//         });
//     } else if (sortValue === 'price-asc') {
//         result.sort((a, b) => a.price - b.price)
//     } else if (sortValue === 'price-desc') {
//         result.sort((a, b) => b.price - a.price)
//     }

//     displayPlants(result)
// }

// document.getElementById('search').addEventListener('input', updateDisplay)
// document.getElementById('category').addEventListener('change', updateDisplay)
// document.getElementById('sort').addEventListener('change', updateDisplay)
// document.getElementById('chooseCity').addEventListener('change', () => {
//     let city = document.getElementById('chooseCity').value.toLowerCase()
//     wheatherDisplay(city)
// })
// wheatherDisplay('casablanca');


// async function renderData() {
//     const allPlants = await getData();
//     displayPlants(allPlants)
//     getCategories(allPlants)
// }

// renderData()

// function createObject() {
//     const form = document.getElementById('form')
//     const btnAnnuler = document.getElementById('btn-annuler')
//     const btnAjoute = document.getElementById('btn-ajoute')
//     const AddNav = document.getElementById('AddNav')

//     btnAnnuler.addEventListener('click', () => {
//         form.classList.add('hidden')
//     })
//     AddNav.addEventListener('click', () => {
//         form.classList.remove('hidden')
//         form.classList.add('flex')
//     })
//     btnAjoute.addEventListener('click', () => {
//     })
// }

// createObject()

// async function displayStats() {
//     const references = document.getElementById('References');
//     const quantity = document.getElementById('quantity');
//     const value = document.getElementById('value');
//     const needsRestock = document.getElementById('needs-restocking')
//     const totalProducts = document.getElementById('TotalProducts')

//     const data = await getData();

//     let totalQuantity = 0;
//     let totalValue = 0;
//     let Restock = 0;

//     data.forEach(plant => {
//         totalQuantity += Number(plant.quantity);
//         totalValue += Number(plant.quantity) * Number(plant.price);
//         if (plant.quantity <= 5) {
//             Restock++
//         }
//     });

//     quantity.textContent = totalQuantity;
//     value.textContent = `${totalValue} MAD`;
//     references.textContent = data.length
//     totalProducts.textContent = data.length
//     needsRestock.textContent = `${Restock} varieties need restocking`
// }

// displayStats();