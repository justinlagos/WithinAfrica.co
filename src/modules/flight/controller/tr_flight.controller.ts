// import { Controller, Get, Body , Param , Post , Query, BadRequestException } from '@nestjs/common';
// import { FlightService2 }  from '../serice/tr_flight.service';
// import { FlightSearchDto }  from '../dto/tr_flight-search.dto';
// import { FlightSelectDto }  from '../dto/tr_flight-select.dto';
// import { FlightBookingDto }  from '../dto/tr_flight-booking.dto';




// @Controller({
//     path: 'flight2',
//     version: '1',
//   })
// export class FlightController2 {
//   constructor(private readonly flightService: FlightService2) {}

//   @Post('search')
//   search(@Body() dto: FlightSearchDto) {
//     return this.flightService.saveSearch(dto);
//   }

//   @Get('search/:id')
//   getSearch(@Param('id') id: string) {
//     return this.flightService.getSearch(id);
//   }

//   @Post('select')
//   select(@Body() dto: FlightSelectDto) {
//     return this.flightService.selectFlight(dto);
//   }

//   @Post('book')
//   book(@Body() dto: FlightBookingDto) {
//     return this.flightService.bookFlight(dto);
//   }

//   @Get('book/:id')
//   getBooking(@Param('id') id: string) {
//     return this.flightService.getBooking(id);
//   }
// }