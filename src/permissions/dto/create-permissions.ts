import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreatePermissionDto {
  @IsString()      // harus berupa teks
  @IsNotEmpty()    // tidak boleh kosong
  @MaxLength(100)  // maksimal 100 karakter (sesuai kolom varchar(100) di database)
  name: string;

  @IsOptional()    // boleh tidak dikirim
  @IsString()
  @MaxLength(255)
  description?: string; // tanda ? artinya opsional

  @IsOptional()
  @IsBoolean()     // kalau dikirim, harus true/false
  isActive?: boolean;
}