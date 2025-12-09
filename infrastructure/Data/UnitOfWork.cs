using System;
using System.Collections.Concurrent;
using core.Entities;
using core.Interface;

namespace infrastructure.Data;

public class UnitOfWork (ApplicationDbContex context): IUnitOfWork
{
    private readonly ConcurrentDictionary<string ,Object> _repository = new();
    public async Task<bool> Complete()
    {
        return await context.SaveChangesAsync() > 0;
    }

    public IGenericRepository<TEntity> Repository<TEntity>() where TEntity : BaseEntity
    {
        var type = typeof(TEntity).Name;
        return (IGenericRepository<TEntity>) _repository.GetOrAdd(type, t =>
        {
            var repositoryType = typeof(GenericRepository<>).MakeGenericType(typeof(TEntity));
            return Activator.CreateInstance(repositoryType , context)?? throw new InvalidOperationException($"Cannot create an instance of {repositoryType}");
        });
    }
}
