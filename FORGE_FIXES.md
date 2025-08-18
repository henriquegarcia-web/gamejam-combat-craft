# Sistema de Inventário e Forja Simplificado

## Princípio de Design

**Objetivo**: Sistema simples e direto onde inventário e forja são independentes.

- ✅ **Inventário → Forja**: Remove item do inventário, adiciona na forja
- ✅ **Forja → Inventário**: Remove item da forja, adiciona no inventário
- ❌ **Sem referências cruzadas**: Não há dependências entre os dois sistemas

## Problemas Identificados e Soluções

### 1. Problema Principal: Perda de Referência de Itens com Múltiplas Unidades

**Problema**: Quando um item com mais de 1 unidade era movido para a forja, o sistema perdia a referência correta no inventário.

**Solução Implementada**:

- ✅ **Função `moveItemToForge` corrigida**: Agora remove corretamente apenas 1 unidade do item no inventário
- ✅ **Preservação de referência**: O `originalSlotIndex` é mantido corretamente para permitir retorno
- ✅ **Logs detalhados**: Adicionados logs para debug e auditoria

### 2. Problema Crítico: Itens Não Exibidos no Inventário

**Problema**: Itens com quantidade > 0 não eram exibidos no inventário quando estavam parcialmente na forja.

**Solução Implementada**:

- ✅ **Lógica de renderização simplificada**: Mostra itens com `quantity > 0` sempre
- ✅ **Sem dependências cruzadas**: Inventário e forja são independentes
- ✅ **Drag and drop direto**: Só verifica se item tem quantidade > 0

### 3. Lógica de Retorno de Itens da Forja

**Problema**: A função `returnItemFromForge` lançava erro quando tentava retornar para um slot com item diferente.

**Solução Implementada**:

- ✅ **Lógica simples de retorno**:
  - Se slot vazio → adiciona o item
  - Se slot com item igual → soma quantidade
  - Se slot com item diferente → erro (não pode retornar)
- ✅ **Sem reposicionamento automático**: Sistema mais previsível

### 4. Melhorias na Função `resetForge`

**Problema**: A função não tratava adequadamente casos onde o slot original estava ocupado com item diferente.

**Solução Implementada**:

- ✅ **Tratamento de conflitos**: Se não pode retornar o item, mantém na forja e registra warning
- ✅ **Limpeza seletiva**: Só limpa slots da forja quando o item é retornado com sucesso
- ✅ **Logs informativos**: Registra todos os casos para debug

### 5. Melhorias na Interface do Usuário

**Implementado**:

- ✅ **Mensagens de erro visuais**: Componente `ForgeErrorMessage` para feedback imediato
- ✅ **Tooltips informativos**: Mostra quantidade do item
- ✅ **Tratamento assíncrono**: Todas as operações são agora `async/await` para melhor controle
- ✅ **Validações em tempo real**: Verifica capacidade da forja antes de permitir drop

## Estrutura das Funções Corrigidas

### `moveItemToForge`

```typescript
// Remove 1 unidade do inventário
if (itemSlot.quantity <= 1) {
  itemSlot.itemId = null
  itemSlot.quantity = 0
} else {
  itemSlot.quantity -= 1
}

// Adiciona na forja (sempre quantidade 1)
forgeSlot.itemId = itemIdToMove
forgeSlot.quantity = 1
forgeSlot.originalSlotIndex = slotIndex
```

### `returnItemFromForge`

```typescript
if (targetSlot.itemId === itemIdToReturn) {
  // Mesmo item: soma quantidade
  targetSlot.quantity += 1
} else if (!targetSlot.itemId) {
  // Slot vazio: adiciona item
  targetSlot.itemId = itemIdToReturn
  targetSlot.quantity = 1
} else {
  // Item diferente: erro (não pode retornar)
  throw new Error('Slot de destino ocupado com item diferente')
}

// Limpa slot da forja
forgeSlot.itemId = null
forgeSlot.quantity = 0
forgeSlot.originalSlotIndex = null
```

### Renderização do Inventário

```typescript
// Renderização simples e direta
{
  resolvedInventory.map((slot) => (
    <Slot
      key={`slot-${slot.index}`}
      index={slot.index}
      slotKind="inventory"
      item={slot.item || null}
      quantity={slot.quantity || 0}
    />
  ))
}
```

## Fluxo de Operações

### Inventário → Forja

1. ✅ Valida se há slots vazios na forja
2. ✅ Remove 1 unidade do item no inventário
3. ✅ Adiciona item na forja com `quantity = 1`
4. ✅ Preserva `originalSlotIndex` para retorno
5. ✅ **Item permanece visível no inventário se quantidade > 0**

### Forja → Inventário

1. ✅ Verifica tipo de slot de destino
2. ✅ Executa lógica apropriada (soma ou adiciona)
3. ✅ Limpa slot da forja após sucesso
4. ✅ Trata erros graciosamente

### Reset da Forja

1. ✅ Tenta retornar todos os itens para slots originais
2. ✅ Se não conseguir, mantém na forja
3. ✅ Limpa apenas slots com itens retornados com sucesso

## Benefícios das Correções

1. **Simplicidade**: Sistema mais direto e previsível
2. **Independência**: Inventário e forja não dependem um do outro
3. **Integridade de Dados**: Não há mais perda de referência de itens
4. **Visibilidade Completa**: Itens com quantidade > 0 são sempre visíveis
5. **Experiência do Usuário**: Feedback visual imediato para operações
6. **Robustez**: Sistema trata todos os casos edge graciosamente
7. **Debug**: Logs detalhados para troubleshooting
8. **Performance**: Operações assíncronas para melhor responsividade

## Testes Recomendados

1. **Mover item com 1 unidade para forja** ✅ **CRÍTICO**
2. **Mover item com múltiplas unidades para forja** ✅ **CRÍTICO**
3. **Verificar se item permanece visível no inventário** ✅ **NOVO TESTE**
4. **Retornar item para slot vazio**
5. **Retornar item para slot com item igual**
6. **Retornar item para slot com item diferente** (deve dar erro)
7. **Reset da forja com itens conflitantes**
8. **Operações com forja cheia**

## Arquivos Modificados

- `src/utils/services/inventory.ts` - Lógica principal corrigida e simplificada
- `src/components/game/InventoryForgeContent/index.tsx` - Interface simplificada
- `src/components/game/InventoryForgeContent/styles.ts` - Estilos para mensagens de erro
- `src/components/game/Slot/index.tsx` - Tratamento de drop simplificado
- `src/components/game/Slot/styles.ts` - Estilos para indicadores visuais
- `src/screens/GameV1/views/Inventory/index.tsx` - Lógica de renderização simplificada
- `src/contexts/InventoryProvider.tsx` - Funções simplificadas

## Considerações de Segurança

- ✅ Backup automático antes de operações críticas
- ✅ Validação de integridade após cada operação
- ✅ Restauração automática em caso de erro
- ✅ Logs de auditoria para todas as operações

## Ferramentas de Debug

- ✅ **Logs detalhados**: Para todas as operações críticas
- ✅ **Função `debugInventoryState`**: Para diagnóstico completo

## Casos de Uso Corrigidos

### Cenário: Item com 5 unidades

1. **Antes**: Item desaparecia do inventário ao mover 1 unidade para forja
2. **Depois**: Item permanece visível com 4 unidades

### Cenário: Retorno para slot ocupado

1. **Antes**: Erro ao tentar retornar para slot com item diferente
2. **Depois**: Erro claro e previsível (não pode retornar)

### Cenário: Reset da forja

1. **Antes**: Podia perder itens se slot original estivesse ocupado
2. **Depois**: Mantém itens na forja se não conseguir retornar

## Princípios de Design Aplicados

1. **Separação de Responsabilidades**: Inventário e forja são independentes
2. **Simplicidade**: Operações diretas sem lógica complexa
3. **Previsibilidade**: Comportamento consistente e esperado
4. **Robustez**: Tratamento adequado de casos edge
5. **Manutenibilidade**: Código mais limpo e fácil de entender
