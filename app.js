document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('pizzas-container');

    // Mostrar mensaje de carga
    container.innerHTML = '<p class="col-span-full text-center text-gray-500 text-lg">Cargando nuestras especialidades...</p>';

    try {
        // Fetch de datos
        const respuesta = await fetch('data/pizzalist.json');
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const pizzas = await respuesta.json();

        // Limpiar contenedor
        container.innerHTML = '';

        // Verificar si hay pizzas
        if (!pizzas || pizzas.length === 0) {
            container.innerHTML = '<p class="col-span-full text-center text-gray-500 text-lg">No se encontraron especialidades.</p>';
            return;
        }

        // Crear fragmento para mejor rendimiento (evita reflows múltiples)
        const fragment = document.createDocumentFragment();

        pizzas.forEach(pizza => {
            const pizzaCard = document.createElement('div');
            pizzaCard.className = 'pizza-card';
            pizzaCard.innerHTML = `
                <div class="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
                    <div class="relative overflow-hidden h-48 md:h-56">
                        <img 
                            src="${pizza.image}" 
                            alt="Pizza ${pizza.name}" 
                            class="w-full h-full object-cover transition duration-300 ease-in-out hover:scale-[1.03]"
                            onerror="this.onerror=null; this.src='https://placehold.co/600x400/999/FFF?text=Imagen+No+Disp';"
                        >
                    </div>
                    <div class="p-5 flex flex-col flex-grow">
                        <h2 class="text-xl font-bold text-gray-900 mb-1">${pizza.name}</h2>
                        <p class="text-sm text-gray-500 mb-4 flex-grow">${pizza.ingredients}</p>
                    </div>
                </div>
            `;
            fragment.appendChild(pizzaCard);
        });

        container.appendChild(fragment);

    } catch (error) {
        console.error('Error al cargar las pizzas:', error);
        container.innerHTML = `
            <div class="col-span-full text-center">
                <p class="text-red-500 text-lg mb-2">Error al cargar los datos</p>
                <p class="text-gray-500">Por favor, inténtelo de nuevo más tarde</p>
                <button onclick="location.reload()" class="mt-4 bg-[#e75345] text-white px-4 py-2 rounded-lg">
                    Reintentar
                </button>
            </div>
        `;
    }
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;

    // 1. Revisar preferencia guardada o del sistema al cargar
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
        updateIcon(true);
    } else {
        htmlElement.classList.remove('dark');
        updateIcon(false);
    }

    // 2. Función para alternar el tema
    themeToggleBtn.addEventListener('click', () => {
        if (htmlElement.classList.contains('dark')) {
            htmlElement.classList.remove('dark');
            localStorage.theme = 'light';
            updateIcon(false);
        } else {
            htmlElement.classList.add('dark');
            localStorage.theme = 'dark';
            updateIcon(true);
        }
    });

    // 3. Función auxiliar para cambiar el icono
    function updateIcon(isDark) {
        if (isDark) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun'); // Cambia a sol en modo oscuro
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon'); // Cambia a luna en modo claro
        }
    }
});
