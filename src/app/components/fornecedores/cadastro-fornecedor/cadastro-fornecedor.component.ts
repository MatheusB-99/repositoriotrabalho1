import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';

import { Fornecedor } from '../../../models/fornecedor.model';
import { FornecedorService } from '../../../services/fornecedor.service';

@Component({
  selector: 'app-cadastro-fornecedor',
  imports: [ReactiveFormsModule],
  templateUrl: './cadastro-fornecedor.component.html',
  styleUrl: './cadastro-fornecedor.component.css'
})
export class CadastroFornecedorComponent implements OnInit {

  fornecedorId!: number;
  formFornecedor = new FormGroup({
    nome: new FormControl(''),
    cnpj: new FormControl(''),
    fone: new FormControl('')
  });

  constructor(
    private fornecedorService: FornecedorService,
    private route: ActivatedRoute
  ) {}

  
  async ngOnInit() {
    this.fornecedorId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.fornecedorId) {
      const fornecedor = await this.fornecedorService.getFornecedorById(this.fornecedorId);
      if (fornecedor) {
        this.formFornecedor = new FormGroup({
          nome: new FormControl(fornecedor.nome),
          cnpj: new FormControl(fornecedor.cnpj),
          fone: new FormControl(fornecedor.fone)
        });
      }
    }
  }

  salvarFornecedor() {
    if (this.formFornecedor.valid) {
      const fornecedor: Fornecedor = {
        nome: this.formFornecedor.value.nome!,
        cnpj: this.formFornecedor.value.cnpj!,
        fone: this.formFornecedor.value.fone!
      };

      if (this.fornecedorId) {
        this.fornecedorService.updateFornecedor(this.fornecedorId, fornecedor).then(() => {
          Swal.fire({
            icon: 'success',
            title: 'Fornecedor atualizado!',
            text: 'Os dados foram atualizados com sucesso.',
            timer: 5000,
            showConfirmButton: true
          });
        });
      } else {
        this.fornecedorService.addFornecedor(fornecedor).then(() => {
          Swal.fire({
            icon: 'success',
            title: 'Cadastro realizado!',
            text: 'O fornecedor foi cadastrado com sucesso.',
            timer: 5000,
            showConfirmButton: true
          });
          this.formFornecedor.reset();
        });
      }
    }
  }
}
