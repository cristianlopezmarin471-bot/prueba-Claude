#include <iostream>
#include <limits>
#include <string>
#include <vector>

// Módulo de consola independiente: se puede compilar y probar sin la aplicación web.
// La web puede integrarlo después mediante una API o ejecutándolo como proceso aparte.
struct Producto {
	std::string nombre;
	int cantidad;
};

void mostrarProducto(const Producto* producto) {
	if (producto == nullptr) return;
	std::cout << producto->nombre << " (cantidad: " << producto->cantidad << ")\n";
}

int leerEntero(const char* mensaje) {
	int valor;
	while (true) {
		std::cout << mensaje;
		if (std::cin >> valor) {
			std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
			return valor;
		}
		std::cout << "Entrada no válida; escribe un número.\n";
		std::cin.clear();
		std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
	}
}

int main() {
	std::vector<Producto> inventario; // Gestión automática de memoria; sin new/delete.

	while (true) {
		std::cout << "\n1. Añadir producto\n2. Listar productos\n0. Salir\n";
		const int opcion = leerEntero("Opción: ");
		if (opcion == 0) break;

		if (opcion == 1) {
			Producto producto{};
			std::cout << "Nombre: ";
			std::getline(std::cin, producto.nombre);
			producto.cantidad = leerEntero("Cantidad: ");
			inventario.push_back(producto);
		} else if (opcion == 2) {
			if (inventario.empty()) {
				std::cout << "Inventario vacío.\n";
			} else {
				for (const Producto& producto : inventario)
					mostrarProducto(&producto); // Puntero no propietario al elemento.
			}
		} else {
			std::cout << "Opción desconocida.\n";
		}
	}
	return 0;
}
