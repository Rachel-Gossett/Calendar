<?php
// generate_hash.php
$password = 'SecretPass123'; // Change this to your chosen password
$hash = password_hash($password, PASSWORD_DEFAULT);

echo "Password: $password <br>";
echo "Hashed Password: $hash";
?>