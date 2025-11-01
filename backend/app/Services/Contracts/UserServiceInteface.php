<?php

namespace App\Services\Contracts;

use App\Models\User;

interface UserServiceInteface
{
    public function createUser(array $data): User;
}
