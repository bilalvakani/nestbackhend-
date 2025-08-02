import { Body, Controller, Get,Post } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer.dto';

@Controller('customer')
export class CustomerController {
    constructor(private readonly customerServices:CustomerService){}

    @Get()
    getCustomers(){
        return this.customerServices.getAllCustomers();
    }
    @Post()
    addCustomer(@Body() createCustomerDto:CreateCustomerDto){
       return this.customerServices.addCustomer(createCustomerDto)
    }
}
