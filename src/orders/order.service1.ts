// import { Injectable, BadRequestException, InternalServerErrorException } from '@nestjs/common';
// import { DataSource } from 'typeorm';
// import { Order } from './entity/entity-orders.js';
// import { OrderItem } from './entity/entity-orders.js';
// import { Product } from '../products/entity/entity-products.js';
// import { CreateOrderDto } from './dto/create-orders.js';

// @Injectable()
// export class OrdersService {
//   constructor(private readonly dataSource: DataSource) {}

//   //fungsi untuk menambahkan order baru
//   async createOrder(orderDate: any) {
//    //1.membuka koneksi khusus ke connection pool
//    const queryRunner = this.dataSource.createQueryRunner();

//    //2.hubungkan database
//    await queryRunner.connect();

//    //3.buka gerbang transaksi ACID
//    await queryRunner.startTransaction();

//    try {
//     //jalankan logika disini
//     //1.cari data product berdasarkan productId
//     //2.cek apakah stock product cukup
//     //3.jika cukup kurangi stock product
//     //4.buat data order baru
//     //5.commit transaksi
//    }catch (error) {
//     //jika terjadi error rollback transaksi
//     await queryRunner.rollbackTransaction();
//     throw error;
//    }finally{
//     //tutup koneksi database
//     await queryRunner.release();
//    }
//   }
// }