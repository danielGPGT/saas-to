'use client';

import { useState } from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { mockProducts } from '@/lib/mock-data';

interface ParentSelectorProps {
  selectedParentId: string;
  onParentChange: (parentId: string) => void;
}

export function ParentSelector({ selectedParentId, onParentChange }: ParentSelectorProps) {
  const [open, setOpen] = useState(false);

  const selectedProduct = mockProducts.find(p => p.id === selectedParentId);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[300px] justify-between"
        >
          {selectedProduct ? (
            <div className="flex items-center gap-2">
              <span className="truncate">{selectedProduct.name}</span>
              <Badge variant="secondary" className="ml-auto">
                {selectedProduct.productType.replace('_', ' ')}
              </Badge>
            </div>
          ) : (
            "Select parent product..."
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command>
          <CommandInput placeholder="Search products..." />
          <CommandList>
            <CommandEmpty>No products found.</CommandEmpty>
            <CommandGroup>
              {mockProducts.map((product) => (
                <CommandItem
                  key={product.id}
                  value={`${product.name} ${product.location.city} ${product.productType}`}
                  onSelect={() => {
                    onParentChange(product.id);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      selectedParentId === product.id ? "opacity-100" : "opacity-0"
                    )}
                  />
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{product.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {product.productType.replace('_', ' ')}
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {product.location.city}, {product.location.country}
                    </span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
