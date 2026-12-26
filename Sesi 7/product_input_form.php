
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Add New Product</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>

<div class="container mt-5">
    <h1>Add New Product</h1>

    <form action="product_input_form_process.php" method="POST" enctype="multipart/form-data">

        <div class="mb-3">
            <label class="form-label">Product Name</label>
            <input type="text" name="nama_produk" class="form-control">
        </div>

        <div class="mb-3">
            <label class="form-label">Product Description</label>
            <textarea name="deskripsi_produk" class="form-control"></textarea>
        </div>

        <div class="mb-3">
            <label class="form-label">Product Price</label>
            <input type="number" name="harga_produk" class="form-control">
        </div>


        <div class="mb-3">
            <label class="form-label">Product Category</label>

            <select name="kategori_produk" class="form-select" required>
                <option value="">Select Category</option>
                <option value="1">Elektronik</option>
                <option value="2">Fashion</option>
                <option value="3">Aksesoris</option>
                <option value="4">Peralatan Rumah</option>
            </select>
        </div>


        <div class="mb-3">
            <label class="form-label">Product Image</label>
            <input type="file" name="gambar_produk" class="form-control" accept=".jpg,.jpeg,.png,.gif,.webp">
        </div>

        <div class="mb-3">
            <label class="form-label">Product Stock</label>
            <input type="number" name="stok_produk" class="form-control">
        </div>

        <button type="submit" class="btn btn-primary">Submit Product</button>

    </form>
</div>

</body>
</html>
