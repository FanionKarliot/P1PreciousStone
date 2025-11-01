<?php

namespace App\Repositories\Contracts\Common;

use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface AbstractCommonRepositoryInterface
{
    /**
     * Récupère tous les enregistrements
     *
     * @param array $columns
     * @return Collection
     */
    public function all(array $columns = ['*']): Collection;

    /**
     * Récupère un enregistrement par ID
     *
     * @param int $id
     * @param array $columns
     * @return Model|null
     */
    public function find(int $id, array $columns = ['*']): ?Model;

    /**
     * Récupère un enregistrement par ID ou échoue
     *
     * @param int $id
     * @param array $columns
     * @return Model
     */
    public function findOrFail(int $id, array $columns = ['*']): Model;

    /**
     * Trouve le premier enregistrement correspondant aux critères
     *
     * @param array $criteria
     * @param array $columns
     * @return Model|null
     */
    public function findBy(array $criteria, array $columns = ['*']): ?Model;

    /**
     * Récupère tous les enregistrements correspondant aux critères
     *
     * @param array $criteria
     * @param array $columns
     * @return Collection
     */
    public function findAllBy(array $criteria, array $columns = ['*']): Collection;

    /**
     * Crée un nouvel enregistrement
     *
     * @param array $data
     * @return Model
     */
    public function create(array $data): Model;

    /**
     * Met à jour un enregistrement
     *
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function update(int $id, array $data): bool;

    /**
     * Met à jour ou crée un enregistrement
     *
     * @param array $attributes
     * @param array $values
     * @return Model
     */
    public function updateOrCreate(array $attributes, array $values = []): Model;

    /**
     * Supprime un enregistrement
     *
     * @param int $id
     * @return bool
     */
    public function delete(int $id): bool;

    /**
     * Supprime plusieurs enregistrements par critères
     *
     * @param array $criteria
     * @return int
     */
    public function deleteBy(array $criteria): int;

    /**
     * Compte les enregistrements correspondant aux critères
     *
     * @param array $criteria
     * @return int
     */
    public function count(array $criteria = []): int;

    /**
     * Vérifie si un enregistrement existe
     *
     * @param array $criteria
     * @return bool
     */
    public function exists(array $criteria): bool;

    /**
     * Pagine les résultats
     *
     * @param int $perPage
     * @param array $columns
     * @return LengthAwarePaginator
     */
    public function paginate(int $perPage = 15, array $columns = ['*']): LengthAwarePaginator;

    /**
     * Pagine avec critères
     *
     * @param array $criteria
     * @param int $perPage
     * @param array $columns
     * @return LengthAwarePaginator
     */
    public function paginateBy(array $criteria, int $perPage = 15, array $columns = ['*']): LengthAwarePaginator;

    /**
     * Charge les relations
     *
     * @param array $relations
     * @return mixed
     */
    public function with(array $relations): mixed;

    /**
     * Démarre une transaction
     */
    public function beginTransaction(): void;

    /**
     * Valide une transaction
     */
    public function commit(): void;

    /**
     * Annule une transaction
     */
    public function rollback(): void;

    /**
     * Exécute une action dans une transaction
     *
     * @param callable $callback
     * @return mixed
     */
    public function transaction(callable $callback): mixed;

    /**
     * Récupère le modèle associé
     *
     * @return Model
     */
    public function getModel(): Model;

    /**
     * Réinitialise le modèle
     *
     * @return void
     */
    public function resetModel(): void;
}
