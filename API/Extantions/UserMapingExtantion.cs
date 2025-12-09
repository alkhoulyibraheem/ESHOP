using API.DTOs;
using core.Entities;

namespace API.Extantions;

public static class UserMapingExtantion
{
    public static AddresDTO? ToDTO(this Address? address)
    {
        if (address == null) return null;

        return new AddresDTO
        {
            Line1 = address.Line1,
            Line2 = address.Line2,
            city = address.city,
            country = address.country,
        };
    }

    public static Address ToEntity(this AddresDTO addressDTO)
    {
        if (addressDTO == null) throw new ArgumentNullException(nameof(addressDTO));

        return new Address
        {
            Line1 = addressDTO.Line1,
            Line2 = addressDTO.Line2,
            city = addressDTO.city,
            country = addressDTO.country,
        };
    }

    public static void UpdateFromDTO(this Address address, AddresDTO addressDTO)
    {
        if (addressDTO == null) throw new ArgumentNullException(nameof(addressDTO));
        if (address == null) throw new ArgumentNullException(nameof(address));

        address.Line1 = addressDTO.Line1;
        address.Line2 = addressDTO.Line2;
        address.city = addressDTO.city;
        address.country = addressDTO.country;
    }

}
