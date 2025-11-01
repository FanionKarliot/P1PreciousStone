<?php

namespace App\Repositories\Eloquent\Common;

use App\Repositories\Contracts\Common\AbstractCommonRepositoryInterface;
use Illuminate\Contracts\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

/**
 * AbstractCommonRepository
 *
 * Fournit les méthodes CRUD génériques pour tous les repositories
 * Respecte le principe DRY et facilite la maintenance
 */
abstract class AbstractCommonRepository implements AbstractCommonRepositoryInterface
{
    /**
     * @var Model
     */
    protected Model|Builder $model;

    /**
     * AbstractCommonRepository constructor.
     *
     * @param Model $model
     */
    public function __construct(Model $model)
    {
        $this->model = $model;
    }

    /**
     * Récupère tous les enregistrements
     *
     * @param array $columns
     * @return Collection
     */
    public function all(array $columns = ['*']): Collection
    {
        return $this->model->all($columns);
    }

    /**
     * Récupère un enregistrement par ID
     *
     * @param int $id
     * @param array $columns
     * @return Model|null
     */
    public function find(int $id, array $columns = ['*']): ?Model
    {
        return $this->model->find($id, $columns);
    }

    /**
     * Récupère un enregistrement par ID ou échoue
     *
     * @param int $id
     * @param array $columns
     * @return Model
     * @throws \Illuminate\Database\Eloquent\ModelNotFoundException
     */
    public function findOrFail(int $id, array $columns = ['*']): Model
    {
        return $this->model->findOrFail($id, $columns);
    }

    /**
     * Trouve le premier enregistrement correspondant aux critères
     *
     * @param array $criteria
     * @param array $columns
     * @return Model|null
     */
    public function findBy(array $criteria, array $columns = ['*']): ?Model
    {
        return $this->model->where($criteria)->first($columns);
    }

    /**
     * Récupère tous les enregistrements correspondant aux critères
     *
     * @param array $criteria
     * @param array $columns
     * @return Collection
     */
    public function findAllBy(array $criteria, array $columns = ['*']): Collection
    {
        return $this->model->where($criteria)->get($columns);
    }

    /**
     * Crée un nouvel enregistrement
     *
     * @param array $data
     * @return Model
     */
    public function create(array $data): Model
    {
        return $this->model->create($data);
    }

    /**
     * Met à jour un enregistrement
     *
     * @param int $id
     * @param array $data
     * @return bool
     */
    public function update(int $id, array $data): bool
    {
        $record = $this->findOrFail($id);
        return $record->update($data);
    }

    /**
     * Met à jour ou crée un enregistrement
     *
     * @param array $attributes
     * @param array $values
     * @return Model
     */
    public function updateOrCreate(array $attributes, array $values = []): Model
    {
        return $this->model->updateOrCreate($attributes, $values);
    }

    /**
     * Supprime un enregistrement
     *
     * @param int $id
     * @return bool
     */
    public function delete(int $id): bool
    {
        return $this->findOrFail($id)->delete();
    }

    /**
     * Supprime plusieurs enregistrements par critères
     *
     * @param array $criteria
     * @return int Nombre d'enregistrements supprimés
     */
    public function deleteBy(array $criteria): int
    {
        return $this->model->where($criteria)->delete();
    }

    /**
     * Compte les enregistrements correspondant aux critères
     *
     * @param array $criteria
     * @return int
     */
    public function count(array $criteria = []): int
    {
        if (empty($criteria)) {
            return $this->model->count();
        }

        return $this->model->where($criteria)->count();
    }

    /**
     * Vérifie si un enregistrement existe
     *
     * @param array $criteria
     * @return bool
     */
    public function exists(array $criteria): bool
    {
        return $this->model->where($criteria)->exists();
    }

    /**
     * Pagine les résultats
     *
     * @param int $perPage
     * @param array $columns
     * @return LengthAwarePaginator
     */
    public function paginate(int $perPage = 15, array $columns = ['*']): LengthAwarePaginator
    {
        return $this->model->paginate($perPage, $columns);
    }

    /**
     * Pagine avec critères
     *
     * @param array $criteria
     * @param int $perPage
     * @param array $columns
     * @return LengthAwarePaginator
     */
    public function paginateBy(array $criteria, int $perPage = 15, array $columns = ['*']): LengthAwarePaginator
    {
        return $this->model->where($criteria)->paginate($perPage, $columns);
    }

    /**
     * Charge les relations
     *
     * @param array $relations
     * @return $this
     */
    public function with(array $relations): self
    {
        $this->model = $this->model->with($relations);
        return $this;
    }

    /**
     * Démarre une transaction
     *
     * @return void
     */
    public function beginTransaction(): void
    {
        DB::beginTransaction();
    }

    /**
     * Valide une transaction
     *
     * @return void
     */
    public function commit(): void
    {
        DB::commit();
    }

    /**
     * Annule une transaction
     *
     * @return void
     */
    public function rollback(): void
    {
        DB::rollback();
    }

    /**
     * Exécute une action dans une transaction
     *
     * @param callable $callback
     * @return mixed
     * @throws \Throwable
     */
    public function transaction(callable $callback): mixed
    {
        return DB::transaction($callback);
    }

    /**
     * Récupère une nouvelle instance du modèle
     *
     * @return Model
     */
    public function getModel(): Model
    {
        return $this->model;
    }

    /**
     * Réinitialise le modèle
     *
     * @return void
     */
    public function resetModel(): void
    {
        $this->model = app($this->model::class);
    }
}

