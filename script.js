class Producto {
    constructor(nombre, precio, descripcion, imagen, categoria) {
        this.nombre = nombre;
        this.precio = parseFloat(precio);
        this.descripcion = descripcion;
        this.imagen = imagen || this.getImagenPorDefecto();
        this.categoria = categoria || 'otros';
        this.id = Date.now() + Math.random();
        this.fechaCreacion = new Date();
        this.estado = 'activo';
    }
    
    get precioFormateado() {
        return `$${this.precio.toFixed(2)}`;
    }
    
    getImagenPorDefecto() {
        const imagenesPorCategoria = {
            'tecnologia': 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=400&h=300&fit=crop',
            'hogar': 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop',
            'ropa': 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
            'deportes': 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop',
            'otros': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop'
        };
        return imagenesPorCategoria[this.categoria] || imagenesPorCategoria.otros;
    }
    
    get fechaFormateada() {
        return this.fechaCreacion.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }
}

let productos = [];

const productosGrid = document.getElementById('productsGrid');
const productForm = document.getElementById('productForm');
const emptyState = document.getElementById('emptyState');
const productName = document.getElementById('productName');
const productPrice = document.getElementById('productPrice');
const productImage = document.getElementById('productImage');
const productDescription = document.getElementById('productDescription');
const productCategory = document.getElementById('productCategory');
const submitBtn = document.getElementById('submitBtn');
const randomBtn = document.getElementById('randomBtn');
const filterCategory = document.getElementById('filterCategory');
const sortBy = document.getElementById('sortBy');
const addFirstProduct = document.getElementById('addFirstProduct');

const totalProducts = document.getElementById('totalProducts');
const totalValue = document.getElementById('totalValue');
const averagePrice = document.getElementById('averagePrice');
const totalCategories = document.getElementById('totalCategories');

const datosAleatorios = {
    nombres: {
        tecnologia: ['Laptop Gamer', 'Smartphone Pro', 'Tablet HD', 'Smartwatch', 'Cámara 4K', 
                   'Auriculares Inalámbricos', 'Monitor Curvo', 'Teclado Mecánico', 'Mouse Gaming'],
        hogar: ['Sofá Moderno', 'Mesa de Centro', 'Lámpara LED', 'Alfombra Persa', 'Cama King Size'],
        ropa: ['Camiseta Premium', 'Jeans Slim Fit', 'Chaqueta de Cuero', 'Zapatos Deportivos', 'Vestido Elegante'],
        deportes: ['Bicicleta de Montaña', 'Pelota de Fútbol', 'Raqueta de Tenis', 'Pesas Ajustables', 'Colchoneta Yoga'],
        otros: ['Libro Best Seller', 'Mochila Impermeable', 'Reloj Inteligente', 'Gafas de Sol', 'Botella Térmica']
    },
    
    descripciones: [
        'Producto de alta calidad con materiales premium y diseño innovador',
        'Excelente relación calidad-precio, ideal para uso diario',
        'Tecnología de última generación que supera las expectativas',
        'Diseño ergonómico y funcionalidades avanzadas para máxima productividad',
        'Garantía de 2 años y soporte técnico especializado incluido'
    ],
    
    precios: {
        tecnologia: { min: 200, max: 3000 },
        hogar: { min: 50, max: 1500 },
        ropa: { min: 20, max: 500 },
        deportes: { min: 30, max: 1000 },
        otros: { min: 10, max: 300 }
    }
};

const imagenesEjemplo = [
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop'
];

function manejarErrorImagen(event) {
    const imagen = event.target;
    const container = imagen.parentElement;
    
    imagen.style.display = 'none';
    
    const fallback = document.createElement('div');
    fallback.className = 'image-fallback';
    fallback.innerHTML = `
        <div class="image-fallback-icon">📷</div>
        <div>Imagen no disponible</div>
        <div style="font-size: 0.8em; margin-top: 5px;">${imagen.alt || 'Producto sin imagen'}</div>
    `;
    
    container.appendChild(fallback);
}

function inicializarApp() {
    console.log('Inicializando aplicación MarketPlace...');
    
    cargarProductosIniciales();
    configurarEventListeners();
    renderizarProductos();
    
    mostrarNotificacion('MarketPlace listo para usar. ¡Agrega tus productos!', 'info');
}

function cargarProductosIniciales() {
    const productosEjemplo = [
        new Producto(
            'Laptop Gamer RTX 4070',
            1599.99,
            'Laptop de alto rendimiento con procesador Intel i9, 32GB RAM, RTX 4070 y SSD 1TB NVMe',
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop',
            'tecnologia'
        ),
        new Producto(
            'iPhone 15 Pro Max',
            1299.99,
            'Smartphone premium con cámara triple 48MP, pantalla Super Retina XDR y chip A17 Pro',
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop',
            'tecnologia'
        ),
        new Producto(
            'Sofá Seccional Moderno',
            899.99,
            'Sofá de 3 piezas en tela premium, color gris antracita, con soporte lumbar ajustable',
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
            'hogar'
        ),
        new Producto(
            'Zapatillas Running Pro',
            149.99,
            'Zapatillas deportivas con amortiguación Air, tejido transpirable y suela antideslizante',
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
            'deportes'
        ),
        new Producto(
            'Chaqueta de Cuero Genuino',
            299.99,
            'Chaqueta de cuero 100% genuino, corte slim fit, forro térmico y cierre de cremallera',
            'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop',
            'ropa'
        )
    ];
    
    productos = [...productosEjemplo];
    console.log(`Cargados ${productos.length} productos de ejemplo`);
}

function validarFormulario() {
    let esValido = true;
    
    const nombre = productName.value.trim();
    const precio = parseFloat(productPrice.value);
    const imagen = productImage.value.trim();
    const descripcion = productDescription.value.trim();
    
    limpiarErrores();
    
    if (nombre.length < 3) {
        mostrarError('nameError', 'El nombre debe tener al menos 3 caracteres');
        productName.classList.add('error');
        esValido = false;
    }
    
    if (isNaN(precio) || precio <= 0) {
        mostrarError('priceError', 'El precio debe ser un número mayor a 0');
        productPrice.classList.add('error');
        esValido = false;
    }
    
    if (descripcion.length < 10) {
        mostrarError('descError', 'La descripción debe tener al menos 10 caracteres');
        productDescription.classList.add('error');
        esValido = false;
    }
    
    if (imagen && !esUrlValida(imagen)) {
        mostrarError('imageError', 'Ingresa una URL válida de imagen (ej: https://...)');
        productImage.classList.add('error');
        esValido = false;
    }
    
    return esValido;
}

function esUrlValida(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

function mostrarError(idElemento, mensaje) {
    const elemento = document.getElementById(idElemento);
    elemento.textContent = mensaje;
    elemento.style.display = 'block';
}

function limpiarErrores() {
    const errores = document.querySelectorAll('.error-message');
    errores.forEach(error => {
        error.style.display = 'none';
    });
    
    const inputs = document.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.classList.remove('error');
    });
}

function crearProductoAleatorio() {
    const categorias = ['tecnologia', 'hogar', 'ropa', 'deportes', 'otros'];
    const categoriaAleatoria = categorias[Math.floor(Math.random() * categorias.length)];
    
    const nombresCategoria = datosAleatorios.nombres[categoriaAleatoria];
    const nombreAleatorio = nombresCategoria[Math.floor(Math.random() * nombresCategoria.length)];
    
    const descripcionAleatoria = datosAleatorios.descripciones[Math.floor(Math.random() * datosAleatorios.descripciones.length)];
    
    const rangoPrecio = datosAleatorios.precios[categoriaAleatoria];
    const precioAleatorio = (Math.random() * (rangoPrecio.max - rangoPrecio.min) + rangoPrecio.min).toFixed(2);
    
    const imagenAleatoria = imagenesEjemplo[Math.floor(Math.random() * imagenesEjemplo.length)];
    
    return new Producto(
        nombreAleatorio,
        precioAleatorio,
        descripcionAleatoria,
        imagenAleatoria,
        categoriaAleatoria
    );
}

function obtenerProductosFiltradosYOrdenados() {
    let productosFiltrados = [...productos];
    
    const categoriaFiltro = filterCategory.value;
    if (categoriaFiltro !== 'all') {
        productosFiltrados = productosFiltrados.filter(producto => 
            producto.categoria === categoriaFiltro
        );
    }
    
    const orden = sortBy.value;
    switch(orden) {
        case 'recientes':
            productosFiltrados.sort((a, b) => b.id - a.id);
            break;
        case 'nombre-asc':
            productosFiltrados.sort((a, b) => a.nombre.localeCompare(b.nombre));
            break;
        case 'nombre-desc':
            productosFiltrados.sort((a, b) => b.nombre.localeCompare(a.nombre));
            break;
        case 'precio-asc':
            productosFiltrados.sort((a, b) => a.precio - b.precio);
            break;
        case 'precio-desc':
            productosFiltrados.sort((a, b) => b.precio - a.precio);
            break;
    }
    
    return productosFiltrados;
}

function renderizarProductos() {
    console.log(`Renderizando ${productos.length} productos...`);
    
    productosGrid.innerHTML = '';
    
    const productosMostrar = obtenerProductosFiltradosYOrdenados();
    
    if (productosMostrar.length === 0) {
        emptyState.classList.remove('hidden');
        productosGrid.classList.add('hidden');
    } else {
        emptyState.classList.add('hidden');
        productosGrid.classList.remove('hidden');
        
        productosMostrar.forEach((producto, index) => {
            const productoElement = crearElementoProducto(producto, index);
            productosGrid.appendChild(productoElement);
        });
    }
    
    actualizarEstadisticas();
}

function crearElementoProducto(producto, indice) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = producto.id;
    card.dataset.categoria = producto.categoria;
    
    const imageUrl = producto.imagen || 
        'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop';
    
    card.innerHTML = `
        <div class="product-image-container">
            <img src="${imageUrl}" 
                 alt="${producto.nombre}" 
                 class="product-image"
                 loading="lazy"
                 onerror="manejarErrorImagen(event)">
        </div>
        
        <div class="product-content">
            <div class="product-header">
                <h3 class="product-title">${producto.nombre}</h3>
                <span class="product-price">${producto.precioFormateado}</span>
            </div>
            
            <div class="product-meta">
                <span class="product-category">${producto.categoria.charAt(0).toUpperCase() + producto.categoria.slice(1)}</span>
                <span class="product-date">${producto.fechaFormateada}</span>
            </div>
            
            <p class="product-description">${producto.descripcion}</p>
            
            <div class="product-actions">
                <button class="btn btn-secondary btn-sm" onclick="editarProducto('${producto.id}')">
                    Editar
                </button>
                <button class="btn btn-danger btn-sm" onclick="eliminarProducto('${producto.id}')">
                    Eliminar
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function agregarProducto(event) {
    if (event) event.preventDefault();
    
    console.log('Procesando nuevo producto...');
    
    if (!validarFormulario()) {
        mostrarNotificacion('Por favor corrige los errores en el formulario', 'error');
        return;
    }
    
    const nombre = productName.value.trim();
    const precio = productPrice.value;
    const imagen = productImage.value.trim();
    const descripcion = productDescription.value.trim();
    const categoria = productCategory.value;
    
    const nuevoProducto = new Producto(nombre, precio, descripcion, imagen, categoria);
    
    productos.push(nuevoProducto);
    
    mostrarNotificacion(`Producto "${nombre}" agregado exitosamente`, 'success');
    
    productForm.reset();
    renderizarProductos();
    
    console.log(`Producto agregado: ${nombre} - ${nuevoProducto.precioFormateado}`);
}

function eliminarProducto(productoId) {
    console.log(`Intentando eliminar producto ID: ${productoId}`);
    
    const productoIndex = productos.findIndex(p => p.id == productoId);
    
    if (productoIndex !== -1) {
        const nombreProducto = productos[productoIndex].nombre;
        
        productos.splice(productoIndex, 1);
        
        mostrarNotificacion(`Producto "${nombreProducto}" eliminado`, 'info');
        
        renderizarProductos();
        
        console.log(`Producto eliminado: ${nombreProducto}`);
    } else {
        mostrarNotificacion('Producto no encontrado', 'error');
    }
}

function editarProducto(productoId) {
    console.log(`Editando producto ID: ${productoId}`);
    
    const producto = productos.find(p => p.id == productoId);
    
    if (producto) {
        productName.value = producto.nombre;
        productPrice.value = producto.precio;
        productImage.value = producto.imagen;
        productDescription.value = producto.descripcion;
        productCategory.value = producto.categoria;
        
        submitBtn.textContent = 'Actualizar Producto';
        submitBtn.dataset.editing = productoId;
        
        productName.focus();
        
        mostrarNotificacion(`Editando producto "${producto.nombre}"`, 'info');
    }
}

function actualizarProducto(productoId) {
    const productoIndex = productos.findIndex(p => p.id == productoId);
    
    if (productoIndex !== -1) {
        if (!validarFormulario()) {
            mostrarNotificacion('Por favor corrige los errores en el formulario', 'error');
            return;
        }
        
        const nombre = productName.value.trim();
        const precio = parseFloat(productPrice.value);
        const imagen = productImage.value.trim() || productos[productoIndex].imagen;
        const descripcion = productDescription.value.trim();
        const categoria = productCategory.value;
        
        productos[productoIndex] = new Producto(nombre, precio, descripcion, imagen, categoria);
        productos[productoIndex].id = productoId;
        
        mostrarNotificacion(`Producto "${nombre}" actualizado exitosamente`, 'success');
        
        productForm.reset();
        submitBtn.textContent = 'Agregar Producto';
        delete submitBtn.dataset.editing;
        
        renderizarProductos();
        
        console.log(`Producto actualizado: ${nombre}`);
    }
}

function actualizarEstadisticas() {
    const total = productos.length;
    
    let valorTotal = 0;
    let categoriasUnicas = new Set();
    
    productos.forEach(producto => {
        valorTotal += producto.precio;
        categoriasUnicas.add(producto.categoria);
    });
    
    const promedio = total > 0 ? valorTotal / total : 0;
    
    totalProducts.textContent = total;
    totalValue.textContent = `$${valorTotal.toFixed(2)}`;
    averagePrice.textContent = `$${promedio.toFixed(2)}`;
    totalCategories.textContent = categoriasUnicas.size;
    
    if (total === 0) {
        totalProducts.style.color = '#e74c3c';
    } else if (total <= 5) {
        totalProducts.style.color = '#f39c12';
    } else {
        totalProducts.style.color = '#27ae60';
    }
}

function mostrarNotificacion(mensaje, tipo) {
    const notificacion = document.createElement('div');
    notificacion.className = `notification notification-${tipo}`;
    notificacion.textContent = mensaje;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.style.opacity = '0';
        notificacion.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            if (notificacion.parentNode) {
                notificacion.parentNode.removeChild(notificacion);
            }
        }, 300);
    }, 4000);
}

function configurarEventListeners() {
    console.log('Configurando event listeners...');
    
    productForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const productoEditando = submitBtn.dataset.editing;
        
        if (productoEditando) {
            actualizarProducto(productoEditando);
        } else {
            agregarProducto(event);
        }
    });
    
    randomBtn.addEventListener('click', function() {
        const productoAleatorio = crearProductoAleatorio();
        
        productName.value = productoAleatorio.nombre;
        productPrice.value = productoAleatorio.precio;
        productImage.value = productoAleatorio.imagen;
        productDescription.value = productoAleatorio.descripcion;
        productCategory.value = productoAleatorio.categoria;
        
        submitBtn.textContent = 'Agregar Producto';
        delete submitBtn.dataset.editing;
        
        mostrarNotificacion('Formulario llenado con producto aleatorio', 'info');
    });
    
    addFirstProduct.addEventListener('click', function() {
        productName.focus();
        mostrarNotificacion('Completa el formulario para agregar tu primer producto', 'info');
    });
    
    filterCategory.addEventListener('change', renderizarProductos);
    sortBy.addEventListener('change', renderizarProductos);
    
    const inputs = [productName, productPrice, productDescription, productImage];
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            const errorId = this.id === 'productName' ? 'nameError' :
                          this.id === 'productPrice' ? 'priceError' :
                          this.id === 'productDescription' ? 'descError' : 'imageError';
            
            document.getElementById(errorId).style.display = 'none';
            this.classList.remove('error');
        });
    });
    
    document.addEventListener('keydown', function(event) {
        if (event.ctrlKey && event.key === 'Enter') {
            if (document.activeElement === productName || 
                document.activeElement === productPrice || 
                document.activeElement === productDescription) {
                
                agregarProducto();
            }
        }
    });
    
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            productForm.reset();
            submitBtn.textContent = 'Agregar Producto';
            delete submitBtn.dataset.editing;
            limpiarErrores();
        }
    });
}

document.addEventListener('DOMContentLoaded', inicializarApp);

console.log('MARKETPLACE DINAMICO - SEMANA 7');
console.log('Script cargado correctamente');