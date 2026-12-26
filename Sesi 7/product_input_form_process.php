
<?php

// Koneksi database
$koneksi = mysqli_connect("localhost", "root", "", "ecommerce");

if (!$koneksi) {
    die("Database connection failed: " . mysqli_connect_error());
}

// Memastikan form dikirim
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    die("Please submit the product form first.");
}

// Mengambil data form
$namaProduk = trim($_POST['nama_produk'] ?? '');
$deskripsiProduk = trim($_POST['deskripsi_produk'] ?? '');
$hargaProduk = $_POST['harga_produk'] ?? '';
$kategoriProduk = $_POST['kategori_produk'] ?? '';
$stokProduk = $_POST['stok_produk'] ?? '';
$gambarProduk = $_FILES['gambar_produk'] ?? null;

// Validasi nama
if ($namaProduk === '') {
    die("Product name is required.");
}

// Validasi deskripsi
if ($deskripsiProduk === '') {
    die("Product description is required.");
}

// Validasi harga
if ($hargaProduk === '' || !is_numeric($hargaProduk) || $hargaProduk < 0) {
    die("Product price must be a non-negative number.");
}

// Validasi kategori
if (!in_array($kategoriProduk, ['1', '2', '3', '4'], true)) {
    die("Please select a valid category.");
}

// Validasi stok
if ($stokProduk === '' || !ctype_digit((string)$stokProduk)) {
    die("Product stock must be a non-negative whole number.");
}

// Validasi gambar
if (!$gambarProduk || $gambarProduk['error'] !== UPLOAD_ERR_OK) {
    die("Product image is required.");
}

$ekstensi = strtolower(
    pathinfo($gambarProduk['name'], PATHINFO_EXTENSION)
);

$ekstensiDiizinkan = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

if (!in_array($ekstensi, $ekstensiDiizinkan, true)) {
    die("Invalid image format.");
}

// Memeriksa tipe gambar
if (getimagesize($gambarProduk['tmp_name']) === false) {
    die("Uploaded file is not a valid image.");
}

// Membuat folder penyimpanan gambar
$folderGambar = __DIR__ . "/uploads/";

if (!is_dir($folderGambar)) {
    mkdir($folderGambar, 0755, true);
}

// Membuat nama file unik
$namaFile = uniqid("produk_", true) . "." . $ekstensi;

// Memindahkan gambar
if (!move_uploaded_file(
    $gambarProduk['tmp_name'],
    $folderGambar . $namaFile
)) {
    die("Failed to upload product image.");
}

// Menyimpan data ke database
$query = "INSERT INTO products
          (name, description, image, price, quantity, category_id)
          VALUES (?, ?, ?, ?, ?, ?)";

$stmt = mysqli_prepare($koneksi, $query);

if (!$stmt) {
    unlink($folderGambar . $namaFile);
    die("Query preparation failed: " . mysqli_error($koneksi));
}

mysqli_stmt_bind_param(
    $stmt,
    "sssdii",
    $namaProduk,
    $deskripsiProduk,
    $namaFile,
    $hargaProduk,
    $stokProduk,
    $kategoriProduk
);

// Menjalankan query
if (mysqli_stmt_execute($stmt)) {

    $berhasil = true;

} else {

    unlink($folderGambar . $namaFile);
    die("Failed to save product: " . mysqli_stmt_error($stmt));

}

mysqli_stmt_close($stmt);
mysqli_close($koneksi);

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Product Processing Result</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>

<div class="container mt-5">

    <div class="alert alert-success">
        <h4>Product successfully saved!</h4>
        Product data has been stored in the database.
    </div>

    <p><strong>Product Name:</strong> <?php echo htmlspecialchars($namaProduk); ?></p>
    <p><strong>Description:</strong> <?php echo htmlspecialchars($deskripsiProduk); ?></p>
    <p><strong>Price:</strong> Rp<?php echo htmlspecialchars($hargaProduk); ?></p>
    <p><strong>Stock:</strong> <?php echo htmlspecialchars($stokProduk); ?></p>
    <p><strong>Category ID:</strong> <?php echo htmlspecialchars($kategoriProduk); ?></p>
    <p><strong>Image:</strong> <?php echo htmlspecialchars($namaFile); ?></p>

    <a href="product_input_form.php" class="btn btn-primary">Back to Form</a>

</div>

</body>
</html>
