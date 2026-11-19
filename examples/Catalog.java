public class Catalog {
    private final int minimumStock = 1;

    public boolean isAvailable(int stock) {
        return stock >= minimumStock;
    }
}
