import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
    public getHello():string{
        return "wow"
    }

    public introduce():string {
        return "Im rex !"
    }

    public modifyDetail():string{
        return "Succesfully modified"
    }
}
