<?php

include 'config.php';

$nama = $_POST['name'];
$email = $_POST['email'];
$whatsapp = $_POST['phone'];
$topik = $_POST['topic'];
$pesan = $_POST['message'];

$sql = "INSERT INTO contacts
(nama,email,whatsapp,topik,pesan)
VALUES
(?,?,?,?,?)";

$stmt = mysqli_prepare($conn, $sql);

mysqli_stmt_bind_param(
    $stmt,
    "sssss",
    $nama,
    $email,
    $whatsapp,
    $topik,
    $pesan
);

if(mysqli_stmt_execute($stmt)){
    echo json_encode([
        "success"=>true,
        "message"=>"Pesan berhasil dikirim."
    ]);
}else{
    echo json_encode([
        "success"=>false,
        "message"=>"Gagal mengirim pesan."
    ]);
}
?>