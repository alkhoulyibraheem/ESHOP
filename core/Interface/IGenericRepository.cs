using core.Entities;

namespace core.Interface;

public interface IGenericRepository<T> where T : BaseEntity
{
    void Add(T Entitiy);
    void Update(T Entitiy);
    void Delete(T Entitiy);
    bool Exists(int id);
    Task<IReadOnlyList<T>> GetAllAsync();
    Task<T?> GetByIdAsync(int id);
    
    Task<T?> GetEntityWithSpec(ISpecification<T> spec);
    Task<IReadOnlyList<T>> GetAllWithSpec(ISpecification<T> spec);
    Task<TResult?> GetEntityWithSpec<TResult>(ISpecification<T,TResult> spec);
    Task<IReadOnlyList<TResult>>GetAllWithSpec<TResult>(ISpecification<T,TResult> spec);
    Task<int> CountAsync(ISpecification<T> spec);

}
