export class DBRepository {
  model;
  constructor(model) {
    this.model = model;
  }

  async create(item) {
    return await this.model.create(item);
  }
  async update(filter, update, option = {}) {
    return await this.model.findOneAndUpdate(filter,update,option);
  }
  
  async getOne(filter){
    return await this.model.findOne(filter)
  }
  async getAll(filter,projection={},options={}){
    return await this.model.find(filter,projection,options);
  }

    async RemoveOne(filter){
    return await this.model.deleteOne(filter);
  }
  

}
