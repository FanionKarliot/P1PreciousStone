<?php

namespace App\Repositories\Eloquent;

use App\Models\User;
use App\Repositories\Contracts\UserRepositoryInterface;
use App\Repositories\Eloquent\Common\AbstractCommonRepository;

class UserRepository extends AbstractCommonRepository implements UserRepositoryInterface
{
    /**
     * UserRepository constructor.
     */
    public function __construct(User $model)
    {
        parent::__construct($model);
    }

    /**
     * Trouve un utilisateur par email
     */
    public function findByEmail(string $email) : ?User {
        return $this->findBy(['email' => $email]);
    }

    public function createUser(array $data) : User {
        return $this->create($data);
    }
}
