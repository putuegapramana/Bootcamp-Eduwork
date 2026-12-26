
<?php
    $name = "Ega";
    $age = 21;

    $nextAge = $age + 1;

    if ($age >= 18) {
        $status = "Dewasa";
    } else {
        $status = "Belum Dewasa";
    }
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profil Pengguna</title>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">

    <style>
        body {
            background-color: #f1f5f9;
            font-family: Arial, sans-serif;
        }

        .profile-card {
            max-width: 500px;
            margin: 80px auto;
            padding: 35px;
            background-color: white;
            border-radius: 16px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
        }

        .profile-title {
            color: #2563eb;
            font-weight: bold;
        }

        .profile-info {
            background-color: #f8fafc;
            padding: 12px 16px;
            margin-top: 12px;
            border-radius: 8px;
        }
    </style>
</head>

<body>

    <div class="container">
        <div class="profile-card">
            <h2 class="profile-title">User Profile</h2>
            <p class="text-muted">Informasi pengguna sederhana menggunakan PHP.</p>

            <div class="profile-info">
                <strong>Nama:</strong>
                <?php echo $name; ?>
            </div>

            <div class="profile-info">
                <strong>Usia:</strong>
                <?php echo $age; ?> tahun
            </div>

            <div class="profile-info">
                <strong>Usia Tahun Depan:</strong>
                <?php echo $nextAge; ?> tahun
            </div>

            <div class="profile-info">
                <strong>Status:</strong>
                <?php echo $status; ?>
            </div>
        </div>
    </div>

</body>
</html>
